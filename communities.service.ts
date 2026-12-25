import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import slugify from 'slugify';
import { Community, CommunityDocument } from './schemas/community.schema';
import { CreateCommunityDto } from './dto/create-community.dto';
import { UsersService } from '../users/users.service';
import { MembershipsService } from '../memberships/memberships.service';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name) private readonly communityModel: Model<CommunityDocument>,
    private readonly usersService: UsersService,
    private readonly membershipsService: MembershipsService,
  ) {}

  async findAll(search?: string) {
    const filter = search?.trim()
      ? { $text: { $search: search.trim() } }
      : {};
    return this.communityModel.find(filter).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string) {
    const community = await this.communityModel.findById(id).exec();
    if (!community) throw new NotFoundException('Community not found');
    return community;
  }

  async create(dto: CreateCommunityDto) {
    await this.usersService.findOne(dto.userId);
    const slug = slugify(dto.name, { lower: true, strict: true, trim: true });
    const community = await this.communityModel.create({
      name: dto.name,
      description: dto.description,
      type: dto.type,
      slug,
      createdBy: new Types.ObjectId(dto.userId),
    });
    // The user who creates the community is automatically its admin.
    await this.membershipsService.addMember(community.id, dto.userId, 'admin');
    return community;
  }

  async addMember(communityId: string, userId: string) {
    await this.findOne(communityId);
    await this.usersService.findOne(userId);
    return this.membershipsService.addMember(communityId, userId, 'member');
  }
}
