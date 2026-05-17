import connectDB from "@/lib/mongodb";
import { NextRequest,NextResponse } from "next/server";
import Event from "@/database/event.model";
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config();
console.log("Cloudinary Config Test:", {
  cloud_name: cloudinary.config().cloud_name,
  api_key: cloudinary.config().api_key,
  api_secret_exists: !!cloudinary.config().api_secret,
});
export async function POST(request: NextRequest) {
  try {
 await connectDB(); // Ensure database connection is established
 const formData = await request.formData();
    let event;
    try {  
        event =  Object.fromEntries(formData.entries());
    } catch (error) {
        return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
    }
    const file = formData.get('image') as File | null;
    if(!file) {
        return NextResponse.json({ error: 'Image file is required' }, { status: 400 });
    }
    const arrayBuffer = await file.arrayBuffer();

    const buffer = Buffer.from(arrayBuffer);
    const uploadResult =  await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({ resource_type: 'image', folder: 'DevEvent' }, (error, result) => {
            if (error) {
                reject(error);
            } else {
                resolve(result);
            }
        }).end(buffer);
    });

    event.image = (uploadResult as { secure_url: string }).secure_url;

    const createdEvent = await Event.create(event);
    return NextResponse.json(createdEvent, { status: 201 });
} catch (e: any) {
  console.error('Error creating event:', e);

  return NextResponse.json(
    {
      error: e?.message || 'Failed to create event',
    },
    { status: 500 }
  );
}
}

export async function GET() {
  try {
    await connectDB(); // Ensure database connection is established
    const events = await Event.find().sort({ createdAt: -1 });
    return NextResponse.json(events, { status: 200 });
  } catch (e: any) {
    console.error('Error fetching events:', e);
    return NextResponse.json(
      {
        error: e?.message || 'Failed to fetch events',
      },
      { status: 500 }
    );
  }
}