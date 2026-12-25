import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ _id: false })
export class Profile {
  @Prop({ trim: true }) bio?: string;
  @Prop({ trim: true }) location?: string;
  @Prop({ trim: true }) avatar?: string;
}
export const ProfileSchema = SchemaFactory.createForClass(Profile);

@Schema({ timestamps: true, versionKey: false })
export class User {
  @Prop({ required: true, trim: true, maxlength: 100 }) name: string;
  @Prop({ required: true, unique: true, lowercase: true, trim: true, index: true }) email: string;
  @Prop({ type: ProfileSchema, default: () => ({}) }) profile: Profile;
  @Prop({ type: [String], default: [] }) skills: string[];
}
export const UserSchema = SchemaFactory.createForClass(User);
