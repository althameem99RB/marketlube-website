// Cut a muted, web-ready H.264 preview from a video with AVAssetReader -> AVAssetWriter
// (macOS, no ffmpeg needed). avconvert presets came out about 3x too heavy, so this sets
// the bitrate itself.
//
// Build:  swiftc -O encode-preview.swift -o encode-preview
// Usage:  encode-preview <in> <out.mp4> [options]
//
//   --start S       start time in seconds (default 0)
//   --dur D         length in seconds (default: to the end)
//   --long PX       long side of the output in px (default 960; 9:16 -> 540x960)
//   --fps F         frame-rate cap (default 30; a 60 fps source is halved, 25 fps stays 25)
//   --kbps K        target average video bitrate in kbit/s (default 1200)
//   --max-mb M      size cap in MB (default 2.5); if the file lands over it, the bitrate is
//                   lowered in proportion and the cut is encoded again (up to 4 tries)
//   --crop x,y,w,h  crop rectangle in display pixels (after rotation) before scaling,
//                   e.g. to cut a phone number off the bottom of a frame
//   --source-timing keep the source's own frame times instead of a fixed rate. Use it for
//                   variable-rate sources (screen or MediaRecorder recordings, e.g. the Luxart
//                   reels): without it such a source is resampled to its nominal rate and
//                   drops or doubles frames. Constant-rate sources come out the same either way.
//
//   Output: video track only (no audio), H.264 High, BT.709, keyframe every 2 s,
//   fast-start (moov atom first, shouldOptimizeForNetworkUse), even dimensions.
//   Prints: out  WxH  fps  seconds  kbps-target  bytes
//
// Example: encode-preview orig/a.mp4 public/x/a.mp4 --start 3 --dur 12 --long 960 --kbps 1300
import AVFoundation

var inPath = "", outPath = ""
var start = 0.0, durArg = -1.0, longSide = 960.0, fpsCap = 30.0, kbps = 1200.0, maxMB = 2.5
var crop: CGRect? = nil
var sourceTiming = false
var pos: [String] = []
var it = CommandLine.arguments.dropFirst().makeIterator()
while let a = it.next() {
  switch a {
  case "--start": start = Double(it.next() ?? "0") ?? 0
  case "--dur": durArg = Double(it.next() ?? "-1") ?? -1
  case "--long": longSide = Double(it.next() ?? "960") ?? 960
  case "--fps": fpsCap = Double(it.next() ?? "30") ?? 30
  case "--kbps": kbps = Double(it.next() ?? "1200") ?? 1200
  case "--max-mb": maxMB = Double(it.next() ?? "2.5") ?? 2.5
  case "--crop":
    let v = (it.next() ?? "").split(separator: ",").compactMap { Double($0) }
    if v.count == 4 { crop = CGRect(x: v[0], y: v[1], width: v[2], height: v[3]) }
  case "--source-timing": sourceTiming = true
  default: pos.append(a)
  }
}
guard pos.count == 2 else {
  FileHandle.standardError.write("usage: encode-preview <in> <out.mp4> [--start S] [--dur D] [--long PX] [--fps F] [--kbps K] [--max-mb M] [--crop x,y,w,h] [--source-timing]\n".data(using: .utf8)!)
  exit(2)
}
inPath = pos[0]; outPath = pos[1]

func even(_ v: Double) -> Int { max(2, Int((v / 2).rounded()) * 2) }

func encode(bitrate: Double) async throws -> (Int, Int, Double, Double) {
  let asset = AVURLAsset(url: URL(fileURLWithPath: inPath))
  guard let track = try await asset.loadTracks(withMediaType: .video).first else {
    throw NSError(domain: "encode", code: 1, userInfo: [NSLocalizedDescriptionKey: "no video track"])
  }
  let total = try await asset.load(.duration).seconds
  let natural = try await track.load(.naturalSize)
  let pt = try await track.load(.preferredTransform)
  let srcFps = Double(try await track.load(.nominalFrameRate))
  let disp = CGRect(origin: .zero, size: natural).applying(pt)
  let dispW = abs(disp.width), dispH = abs(disp.height)
  let c = crop ?? CGRect(x: 0, y: 0, width: dispW, height: dispH)
  let scale = longSide / max(c.width, c.height)
  let outW = even(c.width * scale), outH = even(c.height * scale)

  // Frame rate: keep the source rate when it is at or under the cap, else halve/step down.
  var fps = srcFps > 0 ? srcFps : 30
  while fps > fpsCap + 0.01 { fps /= 2 }
  let frameDur = CMTime(value: 1000, timescale: CMTimeScale((fps * 1000).rounded()))

  let len = durArg > 0 ? min(durArg, total - start) : total - start
  let range = CMTimeRange(start: CMTime(seconds: start, preferredTimescale: 600),
                          duration: CMTime(seconds: len, preferredTimescale: 600))

  // Display orientation (pt, re-anchored to 0,0), then crop, then scale.
  var tf = pt.concatenating(CGAffineTransform(translationX: -disp.minX, y: -disp.minY))
  tf = tf.concatenating(CGAffineTransform(translationX: -c.minX, y: -c.minY))
  tf = tf.concatenating(CGAffineTransform(scaleX: CGFloat(outW) / c.width, y: CGFloat(outH) / c.height))
  let layer = AVMutableVideoCompositionLayerInstruction(assetTrack: track)
  layer.setTransform(tf, at: .zero)
  let instr = AVMutableVideoCompositionInstruction()
  instr.timeRange = CMTimeRange(start: .zero, duration: CMTime(seconds: total + 1, preferredTimescale: 600))
  instr.layerInstructions = [layer]
  let comp = AVMutableVideoComposition()
  comp.renderSize = CGSize(width: outW, height: outH)
  comp.frameDuration = frameDur
  // Frame times follow the source track (frameDuration then only fills empty edits).
  if sourceTiming { comp.sourceTrackIDForFrameTiming = track.trackID }
  comp.instructions = [instr]
  comp.colorPrimaries = AVVideoColorPrimaries_ITU_R_709_2
  comp.colorTransferFunction = AVVideoTransferFunction_ITU_R_709_2
  comp.colorYCbCrMatrix = AVVideoYCbCrMatrix_ITU_R_709_2

  let reader = try AVAssetReader(asset: asset)
  reader.timeRange = range
  let out = AVAssetReaderVideoCompositionOutput(videoTracks: [track], videoSettings: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
  ])
  out.videoComposition = comp
  out.alwaysCopiesSampleData = false
  reader.add(out)

  let outURL = URL(fileURLWithPath: outPath)
  try? FileManager.default.removeItem(at: outURL)
  let writer = try AVAssetWriter(outputURL: outURL, fileType: .mp4)
  writer.shouldOptimizeForNetworkUse = true
  let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: outW,
    AVVideoHeightKey: outH,
    AVVideoColorPropertiesKey: [
      AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2,
      AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2,
      AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2,
    ],
    AVVideoCompressionPropertiesKey: [
      AVVideoAverageBitRateKey: Int(bitrate * 1000),
      AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
      AVVideoMaxKeyFrameIntervalKey: Int((fps * 2).rounded()),
      AVVideoExpectedSourceFrameRateKey: Int(fps.rounded()),
      AVVideoAllowFrameReorderingKey: true,
    ],
  ])
  input.expectsMediaDataInRealTime = false
  writer.add(input)

  guard reader.startReading() else { throw reader.error ?? NSError(domain: "encode", code: 2) }
  guard writer.startWriting() else { throw writer.error ?? NSError(domain: "encode", code: 3) }
  writer.startSession(atSourceTime: range.start)

  await withCheckedContinuation { (done: CheckedContinuation<Void, Never>) in
    let q = DispatchQueue(label: "encode")
    input.requestMediaDataWhenReady(on: q) {
      while input.isReadyForMoreMediaData {
        if let sb = out.copyNextSampleBuffer() {
          if !input.append(sb) { reader.cancelReading(); input.markAsFinished(); done.resume(); return }
        } else {
          input.markAsFinished(); done.resume(); return
        }
      }
    }
  }
  writer.endSession(atSourceTime: range.end)
  await writer.finishWriting()
  if writer.status != .completed { throw writer.error ?? NSError(domain: "encode", code: 4) }
  return (outW, outH, fps, len)
}

let sem = DispatchSemaphore(value: 0)
Task {
  do {
    var rate = kbps
    for attempt in 1...4 {
      let (w, h, fps, len) = try await encode(bitrate: rate)
      let bytes = (try FileManager.default.attributesOfItem(atPath: outPath)[.size] as? NSNumber)?.intValue ?? 0
      print("\(outPath)\t\(w)x\(h)\t\(String(format: "%.2f", fps))\t\(String(format: "%.2f", len))\t\(Int(rate))\t\(bytes)")
      if Double(bytes) <= maxMB * 1_000_000 || attempt == 4 { break }
      rate = rate * (maxMB * 1_000_000 * 0.95) / Double(bytes)
    }
  } catch {
    FileHandle.standardError.write("encode failed: \(error)\n".data(using: .utf8)!)
    exit(1)
  }
  sem.signal()
}
sem.wait()
