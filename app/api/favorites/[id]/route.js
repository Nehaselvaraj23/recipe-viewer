import dbConnect from '@/lib/dbConnect';
import Favorite from '@/models/Favorite';
import { NextResponse } from 'next/server';

export async function DELETE(req, { params }) {
  await dbConnect();
  const { id } = params;
  const deleted = await Favorite.deleteOne({ recipeId: id });
  return NextResponse.json({ success: true, deleted });
}
