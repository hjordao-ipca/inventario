import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::dashboard.dashboard', ({ strapi }) => ({

    async index(ctx) {

        const products = await strapi.entityService.findMany('api::product.product', {
            pagination: { pageSize: 1000 }
        });

        // agrupar pelos campos calculados (cor)
        const stats = { green: 0, yellow: 0, orange: 0, red: 0 };

        products.forEach((p) => {
            const d1 = new Date(p.receivedDate);
            const diff = (new Date() - d1) / (1000 * 60 * 60 * 24);

            if (diff >= 90) stats.red++;
            else if (diff >= 60) stats.orange++;
            else if (diff >= 30) stats.yellow++;
            else stats.green++;
        });

        ctx.body = `
      <html>
        <head>
          <title>Dashboard Cruz Vermelha</title>
          <style>
            body { font-family: Arial; padding: 40px; }
            .box { padding: 20px; margin-bottom: 20px; border-radius: 10px; color: white; font-size: 22px; }
            .green { background: #3cb371; }
            .yellow { background: #ffd700; }
            .orange { background: #ffa500; }
            .red { background: #ff4500; }
          </style>
        </head>
        <body>
          <h1>Dashboard de Inventário - Cruz Vermelha</h1>

          <div class="box green">Verde: ${stats.green}</div>
          <div class="box yellow">Amarelo: ${stats.yellow}</div>
          <div class="box orange">Laranja: ${stats.orange}</div>
          <div class="box red">Vermelho: ${stats.red}</div>
        </body>
      </html>
    `;
    }
}));
