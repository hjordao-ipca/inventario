export default {
    config: {
        locales: ['pt'],
    },
    bootstrap(app) {
        app.registerPlugin({
            id: 'dashboard-cruz-vermelha',
            isReady: true,
            initializer: () => null,
            name: 'Dashboard Cruz Vermelha',
        });

        app.addMenuLink({
            to: '/plugins/dashboard-cruz-vermelha',
            icon: 'ChartPie',
            intlLabel: { id: 'dashboard-cruz-vermelha.label', defaultMessage: 'Dashboard' },
            Component: async () => {
                const component = await import('./pages/DashboardPage');
                return component;
            },
        });
    },
};
