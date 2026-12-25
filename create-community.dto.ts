import { IsMongoId, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateCommunityDto {
  @IsString() @IsNotEmpty() @MaxLength(120) name: string;
  @IsString() @IsNotEmpty() @MaxLength(2000) description: string;
  @IsString() @IsNotEmpty() @MaxLength(80) type: string;
  @IsMongoId() userId: string;
}
