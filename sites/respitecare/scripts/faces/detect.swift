import Foundation
import Vision
import AppKit
// Prints the face boxes Apple Vision finds in each image as JSON: fractions
// [x0, y0, x1, y1, confidence], y from the top. Run by scripts/faces.mjs.
var out: [String: [[Double]]] = [:]
for path in CommandLine.arguments.dropFirst() {
  let url = URL(fileURLWithPath: path)
  guard let img = NSImage(contentsOf: url), let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
  let req = VNDetectFaceRectanglesRequest()
  req.revision = VNDetectFaceRectanglesRequestRevision3
  let h = VNImageRequestHandler(cgImage: cg, options: [:])
  try? h.perform([req])
  var boxes: [[Double]] = []
  for r in req.results ?? [] {
    let b = r.boundingBox
    boxes.append([b.minX, 1 - b.maxY, b.maxX, 1 - b.minY, Double(r.confidence)].map { ($0 * 1000).rounded() / 1000 })
  }
  out[url.deletingPathExtension().lastPathComponent] = boxes
}
let data = try! JSONSerialization.data(withJSONObject: out, options: [.sortedKeys, .prettyPrinted])
print(String(data: data, encoding: .utf8)!)
