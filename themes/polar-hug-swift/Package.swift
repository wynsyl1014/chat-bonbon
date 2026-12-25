// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "PolarHug",
    platforms: [.macOS(.v13), .iOS(.v16)],
    products: [
        .library(name: "PolarHug", targets: ["PolarHug"]),
        .executable(name: "HugDemo", targets: ["HugDemo"])
    ],
    targets: [
        .target(name: "PolarHug", resources: [.copy("Frames"), .copy("Shop")]),
        .executableTarget(name: "HugDemo", dependencies: ["PolarHug"]),
        .testTarget(name: "PolarHugTests", dependencies: ["PolarHug"])
    ]
)
