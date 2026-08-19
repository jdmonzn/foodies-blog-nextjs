import fs from 'node:fs';
import sql from 'better-sqlite3';
import slugify from 'slugify';
import xss from 'xss';
import { S3 } from '@aws-sdk/client-s3';

const bucketName = process.env.AWS_BUCKET_NAME;
const s3 = new S3({
	region: 'us-east-1',
	credentials: {
		accessKeyId: process.env.AWS_ACCESS_KEY_ID,
		secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
	},
});
const db = sql('meals.db');

export async function getMeals() {
	const stmt = db.prepare('SELECT * FROM meals');
	return stmt.all();
}

export function getMeal(slug) {
	return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
}

export async function saveMeal(meal) {
	meal.slug = slugify(meal.title, { lower: true });
	meal.instructions = xss(meal.instructions);

	const extension = meal.image.name.split('.').pop();
	const fileName = `${meal.slug}.${extension}`;

	const bufferedImage = await meal.image.arrayBuffer();

	await s3.putObject({
		Bucket: bucketName,
		Key: fileName,
		Body: Buffer.from(bufferedImage),
		ContentType: meal.image.type,
	});

	meal.image = fileName;

	db.prepare(
		`
		INSERT INTO meals
			(title, summary, instructions, creator, creator_email, image, slug)
		VALUES(
			@title, 
			@summary, 
			@instructions, 
			@creator, 
			@creator_email, 
			@image, 
			@slug
		)
	`,
	).run(meal);
}

export async function saveMealLocal(meal) {
	meal.slug = slugify(meal.title, { lower: true });
	meal.instruction = xss(meal.instructions);

	const extension = meal.image.name.split('.').pop();
	const fileName = `${meal.slug}.${extension}`;

	const stream = fs.createWriteStream(`public/images/${fileName}`);
	const bufferedImage = await meal.image.arrayBuffer();
	stream.write(Buffer.from(bufferedImage), (error) => {
		if (error) throw new Error('Saving image failed!');
	});

	meal.image = `/images/${fileName}`;
	db.prepare(
		`
		INSERT INTO meals
			(title, summary, instructions, creator, creator_email, image, slug)
		VALUES(
			@title, 
			@summary, 
			@instructions, 
			@creator, 
			@creator_email, 
			@image, 
			@slug
		)
	`,
	).run(meal);
}
