import SwiftUI

struct RootTabView: View {
    private enum AppTab: Hashable {
        case search
        case history
        case training
    }

    @State private var selectedTab: AppTab = .search

    var body: some View {
        // Uma aba normal não volta para a aba anterior ao fechar a busca no iOS 26+.
        tabs
    }

    private var tabs: some View {
        TabView(selection: $selectedTab) {
            Tab("Histórico", systemImage: "clock", value: .history) {
                HistoryView()
            }

            Tab("Treino", systemImage: "graduationcap", value: .training) {
                TrainingView()
            }

            Tab("Buscar", systemImage: "magnifyingglass", value: .search) {
                SearchView()
            }
        }
    }
}
