'use server';

import { redirect } from 'next/navigation';
import { saveMeal } from './meals';
import { revalidatePath } from 'next/cache';

function isInvalid(text) {
	return !text || text.trim() === '';
}

export async function shareMeal(prevState, formData) {
	'use server';
	const meal = {
		title: formData.get('title'),
		summary: formData.get('summary'),
		instructions: formData.get('instructions'),
		image: formData.get('image'),
		creator: formData.get('name'),
		creator_email: formData.get('email'),
	};

	if (
		isInvalid(meal.title) ||
		isInvalid(meal.summary) ||
		isInvalid(meal.instructions) ||
		isInvalid(meal.creator) ||
		isInvalid(meal.creator_email) ||
		!meal.image ||
		meal.image.size === 0
	) {
		return { message: 'Invalid input' };
	}

	try {
		await saveMeal(meal);
	} catch (error) {
		console.error('Failed to save meal image:', error);
		return { message: 'Could not upload the image. Please try again.' };
	}

	revalidatePath('/meals');
	//revalidatePath() takes 2 params, second one is to indicate which to revalidate.
	//page is default - layout will revalidate all pages within that layout
	redirect('/meals');
}
