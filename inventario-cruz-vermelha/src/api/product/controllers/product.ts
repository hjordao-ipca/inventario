import { factories } from '@strapi/strapi';
import dayjs from 'dayjs';

export default factories.createCoreController('api::product.product', ({ strapi }) => ({

    async find(ctx) {
        const { data, meta } = await super.find(ctx);

        const newData = data.map((item) => {
            const receivedDate = item.receivedDate ?? item.attributes?.receivedDate ?? null;

            let daysOld = 0;
            let color = 'green';

            if (receivedDate) {
                daysOld = dayjs().diff(dayjs(receivedDate), 'day');

                if (daysOld >= 90) color = 'red';
                else if (daysOld >= 60) color = 'orange';
                else if (daysOld >= 30) color = 'yellow';
            }

            return {
                ...item,
                color,
                daysOld,
            };
        });

        return { data: newData, meta };
    },

    async findOne(ctx) {
        const response = await super.findOne(ctx);
        const item = response.data;

        const receivedDate = item.receivedDate ?? item.attributes?.receivedDate ?? null;

        let daysOld = 0;
        let color = 'green';

        if (receivedDate) {
            daysOld = dayjs().diff(dayjs(receivedDate), 'day');

            if (daysOld >= 90) color = 'red';
            else if (daysOld >= 60) color = 'orange';
            else if (daysOld >= 30) color = 'yellow';
        }

        response.data = {
            ...item,
            color,
            daysOld,
        };

        return response;
    }

}));
