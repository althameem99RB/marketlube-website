// Render every page of a PDF to PNG at a fixed pixel width using PDFKit (macOS).
// Build: swiftc -O render-pdf.swift -o render-pdf   ·   usage: render-pdf <in.pdf> <outDir> [widthPx=1800]
import Foundation
import PDFKit
import AppKit

let args = CommandLine.arguments
guard args.count >= 3, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])) else {
  FileHandle.standardError.write("cannot open pdf\n".data(using: .utf8)!); exit(1)
}
let outDir = URL(fileURLWithPath: args[2])
try? FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)
let targetW = CGFloat(args.count > 3 ? Double(args[3]) ?? 1800 : 1800)
for i in 0..<doc.pageCount {
  autoreleasepool {
    guard let page = doc.page(at: i) else { return }
    let box = page.bounds(for: .mediaBox)
    let scale = targetW / box.width
    let size = CGSize(width: (box.width * scale).rounded(), height: (box.height * scale).rounded())
    guard let ctx = CGContext(data: nil, width: Int(size.width), height: Int(size.height), bitsPerComponent: 8,
                              bytesPerRow: 0, space: CGColorSpaceCreateDeviceRGB(),
                              bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue) else { return }
    ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
    ctx.fill(CGRect(origin: .zero, size: size))
    ctx.interpolationQuality = .high
    ctx.scaleBy(x: scale, y: scale)
    ctx.translateBy(x: -box.origin.x, y: -box.origin.y)
    page.draw(with: .mediaBox, to: ctx)
    guard let img = ctx.makeImage() else { return }
    let name = String(format: "p-%03d.png", i + 1)
    try? NSBitmapImageRep(cgImage: img).representation(using: .png, properties: [:])?.write(to: outDir.appendingPathComponent(name))
  }
}
print("rendered \(doc.pageCount) pages → \(outDir.path)")
