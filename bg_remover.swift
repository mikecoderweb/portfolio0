import Cocoa
import Vision
import UniformTypeIdentifiers

guard CommandLine.arguments.count > 2 else { 
    print("Usage: swift bg_remover.swift <input> <output>")
    exit(1) 
}

let inputUrl = URL(fileURLWithPath: CommandLine.arguments[1])
let outputUrl = URL(fileURLWithPath: CommandLine.arguments[2])

guard let image = NSImage(contentsOf: inputUrl),
      let cgImage = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
    print("Failed to load image")
    exit(1) 
}

if #available(macOS 14.0, *) {
    print("Running native Vision background removal...")
    let request = VNGenerateForegroundInstanceMaskRequest()
    let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
    
    do {
        try handler.perform([request])
        guard let result = request.results?.first else {
            print("No foreground found")
            exit(1)
        }
        
        let maskedImage = try result.generateMaskedImage(
            ofInstances: result.allInstances,
            from: handler,
            croppedToInstancesExtent: false
        )
        
        let bitmapRep = NSBitmapImageRep(cgImage: maskedImage)
        guard let pngData = bitmapRep.representation(using: .png, properties: [:]) else {
            print("Failed to generate PNG data")
            exit(1)
        }
        
        try pngData.write(to: outputUrl)
        print("Successfully saved backgroundless image!")
        
    } catch {
        print("Error: \(error)")
        exit(1)
    }
} else {
    print("macOS 14+ required")
    exit(1)
}
