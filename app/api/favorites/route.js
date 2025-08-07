import dbConnect from '@/lib/dbConnect';
import Favorite from '@/models/Favorite';

export async function GET() {
  await dbConnect();
  const favorites = await Favorite.find();
  return Response.json({ favorites });
}

export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const favorite = new Favorite(body);

  try {
    await favorite.save();
    return Response.json(favorite);
  } catch (error) {
    console.error('POST Error:', error);
    return Response.json({ error: 'Failed to add favorite' }, { status: 500 });
  }
}

export async function DELETE(req) {
  await dbConnect();
  const body = await req.json();
  const { recipeId } = body;

  try {
    await Favorite.findOneAndDelete({ recipeId });
    return Response.json({ message: 'Deleted successfully' });
  } catch (error) {
    console.error('DELETE Error:', error);
    return Response.json({ error: 'Failed to delete favorite' }, { status: 500 });
  }
}
