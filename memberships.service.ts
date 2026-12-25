import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Membership, MembershipDocument, MembershipRole } from './schemas/membership.schema';

@Injectable()
export class MembershipsService {
  constructor(@InjectModel(Membership.name) private readonly membershipModel: Model<MembershipDocument>) {}
  addMember(communityId: string, userId: string, role: MembershipRole = 'member') {
    return this.membershipModel.create({
      communityId: new Types.ObjectId(communityId),
      userId: new Types.ObjectId(userId),
      role,
    });
  }
}
