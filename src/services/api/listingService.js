import { request } from './apiClient';

const mockListings = [
	{
		id: '1',
		title: 'Modern apartment',
		price: '$1,200',
		location: 'Lahore',
		description: 'Bright apartment with two bedrooms and a simple layout.',
		imageUrl: 'https://picsum.photos/seed/capstone-apartment/900/600',
	},
	{
		id: '2',
		title: 'Studio flat',
		price: '$850',
		location: 'Karachi',
		description: 'Compact studio for quick city living and learning the flow.',
		imageUrl: 'https://picsum.photos/seed/capstone-studio/900/600',
	},
	{
		id: '3',
		title: 'Family house',
		price: '$2,400',
		location: 'Islamabad',
		description: 'A calm family house with more space and a small yard.',
		imageUrl: 'https://picsum.photos/seed/capstone-house/900/600',
	},
];

async function getListings() {
	return request(() => mockListings);
}

async function getListingById(listingId) {
	return request(() => mockListings.find(listing => listing.id === listingId) ?? null);
}

async function getEmptyListings() {
	return request(() => []);
}

async function getBrokenListings() {
	return request(() => {
		throw new Error('Failed to load listings');
	});
}

export { getBrokenListings, getEmptyListings, getListingById, getListings };
