import SwiftUI
import PolarHug

@main
struct HugDemo: App {
    var body: some Scene {
        WindowGroup("抱到你了") {
            HugSample()
                #if os(macOS)
                .frame(minWidth: 350, idealWidth: 410, minHeight: 420, idealHeight: 670)
                #endif
        }
    }
}
