import { ru } from 'date-fns/locale';

export const options = {
	scales: {
		x: {
			type: 'time',
			time: {
				unit: 'day',
				displayFormats: {
					day: 'dd MMM',
				},
			},
			title: {
				display: true,
				text: 'Дата',
				align: 'end',
			},
      adapters: {
        date: {
          locale: ru
        }
      },
		},
		y: {
			title: {
				display: true,
				text: 'Значение (р.)',
				align: 'end',
			},
		},
	},
}
