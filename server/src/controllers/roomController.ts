import { Request, Response, NextFunction } from 'express';
import Room from '../models/Room.js';

// Get all rooms
export const getRooms = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const rooms = await Room.find({ availability: true });
    
    // Map database fields to frontend format
    const formattedRooms = rooms.map((room) => ({
      id: room._id.toString(),
      name: room.name,
      type: room.type.charAt(0).toUpperCase() + room.type.slice(1) + (room.type === 'suite' ? '' : ''),
      size: room.size || '',
      guests: room.capacity,
      beds: room.beds || '',
      price: room.price,
      images: room.images,
      description: room.description,
      amenities: room.amenities,
      highlights: room.highlights || [],
    }));
    
    res.status(200).json({
      status: 'success',
      results: formattedRooms.length,
      data: { rooms: formattedRooms },
    });
  } catch (error) {
    next(error);
  }
};

// Get single room
export const getRoom = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      res.status(404).json({
        status: 'error',
        message: 'Room not found',
      });
      return;
    }
    
    // Map database fields to frontend format
    const formattedRoom = {
      id: room._id.toString(),
      name: room.name,
      type: room.type.charAt(0).toUpperCase() + room.type.slice(1) + (room.type === 'suite' ? '' : ''),
      size: room.size || '',
      guests: room.capacity,
      beds: room.beds || '',
      price: room.price,
      images: room.images,
      description: room.description,
      amenities: room.amenities,
      highlights: room.highlights || [],
    };
    
    res.status(200).json({
      status: 'success',
      data: { room: formattedRoom },
    });
  } catch (error) {
    next(error);
  }
};

// Create room (admin only - placeholder)
export const createRoom = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const room = await Room.create(req.body);
    res.status(201).json({
      status: 'success',
      data: { room },
    });
  } catch (error) {
    next(error);
  }
};

