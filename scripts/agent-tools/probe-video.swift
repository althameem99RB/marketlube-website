// Probe video files with AVFoundation (macOS, no ffmpeg needed) and optionally grab still frames.
//
// Build:  swiftc -O probe-video.swift -o probe-video
// Usage:  probe-video [--frames N] [--at t1,t2,...] [--out DIR] [--max PX] [--jpg] <file>...
//
//   Prints one TSV line per file:
//     name  displayWxH  aspect  seconds  fps  codec  kbps  audio  creationDate
//   displayWxH is the size after the track's preferredTransform (so phone rotation is applied).
//   audio is "aac 2ch 48000Hz" style or "none". creationDate is the file's own metadata date
//   (ISO 8601, UTC) or "-" when the container has none.
//
//   --frames N   also write N frames spread evenly (5%..95%) to DIR as <name>-<ms>.png
//   --at list    write frames at these exact seconds instead (e.g. --at 0.5,3,12.25)
//   --out DIR    where frames go (default: current directory)
//   --max PX     longest side of written frames (default: full size)
//   --jpg        write JPEG (q 0.85) instead of PNG
//
// Example: probe-video --frames 5 --max 640 --out frames/ orig/*.mp4
import AVFoundation
import AppKit

var frames = 0, atTimes: [Double] = [], outDir = ".", maxPx = 0.0, useJpg = false
var files: [String] = []
var it = CommandLine.arguments.dropFirst().makeIterator()
while let a = it.next() {
  switch a {
  case "--frames": frames = Int(it.next() ?? "0") ?? 0
  case "--at": atTimes = (it.next() ?? "").split(separator: ",").compactMap { Double($0) }
  case "--out": outDir = it.next() ?? "."
  case "--max": maxPx = Double(it.next() ?? "0") ?? 0
  case "--jpg": useJpg = true
  default: files.append(a)
  }
}
if files.isEmpty {
  FileHandle.standardError.write("usage: probe-video [--frames N] [--at t1,t2] [--out DIR] [--max PX] [--jpg] <file>...\n".data(using: .utf8)!)
  exit(2)
}
try? FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)

func fourCC(_ v: FourCharCode) -> String {
  let bytes = [24, 16, 8, 0].map { UInt8((v >> $0) & 0xff) }
  return String(bytes: bytes, encoding: .ascii)?.trimmingCharacters(in: .whitespaces) ?? "?"
}
func gcd(_ a: Int, _ b: Int) -> Int { b == 0 ? a : gcd(b, a % b) }

print("name\tdisplay\taspect\tseconds\tfps\tcodec\tkbps\taudio\tcreated")
for path in files {
  let url = URL(fileURLWithPath: path)
  let asset = AVURLAsset(url: url)
  let name = url.deletingPathExtension().lastPathComponent
  let sem = DispatchSemaphore(value: 0)
  Task {
    do {
      let dur = try await asset.load(.duration).seconds
      var w = 0, h = 0, fps: Float = 0, codec = "-", kbps = 0
      if let t = try await asset.loadTracks(withMediaType: .video).first {
        let size = try await t.load(.naturalSize)
        let tf = try await t.load(.preferredTransform)
        let r = CGRect(origin: .zero, size: size).applying(tf)
        w = Int(abs(r.width).rounded()); h = Int(abs(r.height).rounded())
        fps = try await t.load(.nominalFrameRate)
        kbps = Int((try await t.load(.estimatedDataRate)) / 1000)
        if let fd = try await t.load(.formatDescriptions).first { codec = fourCC(CMFormatDescriptionGetMediaSubType(fd)) }
      }
      var audio = "none"
      if let a = try await asset.loadTracks(withMediaType: .audio).first,
         let fd = try await a.load(.formatDescriptions).first,
         let asbd = CMAudioFormatDescriptionGetStreamBasicDescription(fd)?.pointee {
        audio = "\(fourCC(CMFormatDescriptionGetMediaSubType(fd))) \(asbd.mChannelsPerFrame)ch \(Int(asbd.mSampleRate))Hz"
      }
      var created = "-"
      if let cd = try? await asset.load(.creationDate), let d = try? await cd.load(.dateValue) {
        created = ISO8601DateFormatter().string(from: d)
      }
      let g = (w > 0 && h > 0) ? gcd(w, h) : 1
      print("\(name)\t\(w)x\(h)\t\(w / g):\(h / g)\t\(String(format: "%.2f", dur))\t\(String(format: "%.2f", fps))\t\(codec)\t\(kbps)\t\(audio)\t\(created)")

      var times = atTimes
      if times.isEmpty && frames > 0 {
        times = (0..<frames).map { i in dur * (frames == 1 ? 0.5 : 0.05 + 0.9 * Double(i) / Double(frames - 1)) }
      }
      if !times.isEmpty {
        let gen = AVAssetImageGenerator(asset: asset)
        gen.appliesPreferredTrackTransform = true
        if maxPx > 0 { gen.maximumSize = CGSize(width: maxPx, height: maxPx) }
        gen.requestedTimeToleranceBefore = .zero
        gen.requestedTimeToleranceAfter = .zero
        for s in times {
          let (img, _) = try await gen.image(at: CMTime(seconds: min(s, max(dur - 0.05, 0)), preferredTimescale: 600))
          let rep = NSBitmapImageRep(cgImage: img)
          let data = useJpg ? rep.representation(using: .jpeg, properties: [.compressionFactor: 0.85])
                            : rep.representation(using: .png, properties: [:])
          let file = "\(outDir)/\(name)-\(String(format: "%06d", Int((s * 1000).rounded()))).\(useJpg ? "jpg" : "png")"
          try data!.write(to: URL(fileURLWithPath: file))
        }
      }
    } catch { print("\(name)\tERR \(error)") }
    sem.signal()
  }
  sem.wait()
}
