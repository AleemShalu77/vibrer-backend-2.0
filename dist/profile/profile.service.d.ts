import { Repository } from 'typeorm';
import { Model } from 'mongoose';
import { UserProfile } from './entities/user-profile.entity';
import { Gallery } from './entities/gallery.entity';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { User, UserDocument } from '../auth/schemas/user.schema';
export declare class ProfileService {
    private profileRepo;
    private galleryRepo;
    private userModel;
    constructor(profileRepo: Repository<UserProfile>, galleryRepo: Repository<Gallery>, userModel: Model<UserDocument>);
    getOrCreateProfile(mongoUserId: string): Promise<UserProfile>;
    getProfile(mongoUserId: string): Promise<{
        galleries: Gallery[];
        user_info: (import("mongoose").Document<unknown, {}, UserDocument, {}, import("mongoose").DefaultSchemaOptions> & User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        }) | null;
        id: string;
        mongoUserId: string;
        firstName: string | null;
        lastName: string | null;
        fullName: string | null;
        gender: import("./entities/user-profile.entity").Gender | null;
        dateOfBirth: Date | null;
        bio: string | null;
        city: string | null;
        country: string | null;
        profileImg: string | null;
        profileCover: string | null;
        visibility: import("./entities/user-profile.entity").Visibility;
        concertArtist: boolean;
        linkFacebook: string | null;
        linkTwitter: string | null;
        linkInstagram: string | null;
        linkYoutube: string | null;
        linkWebsite: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getProfileById(id: string): Promise<{
        galleries: Gallery[];
        user_info: (import("mongoose").Document<unknown, {}, UserDocument, {}, import("mongoose").DefaultSchemaOptions> & User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        }) | null;
        id: string;
        mongoUserId: string;
        firstName: string | null;
        lastName: string | null;
        fullName: string | null;
        gender: import("./entities/user-profile.entity").Gender | null;
        dateOfBirth: Date | null;
        bio: string | null;
        city: string | null;
        country: string | null;
        profileImg: string | null;
        profileCover: string | null;
        visibility: import("./entities/user-profile.entity").Visibility;
        concertArtist: boolean;
        linkFacebook: string | null;
        linkTwitter: string | null;
        linkInstagram: string | null;
        linkYoutube: string | null;
        linkWebsite: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateProfile(mongoUserId: string, updateDto: UpdateProfileDto): Promise<{
        galleries: Gallery[];
        user_info: (import("mongoose").Document<unknown, {}, UserDocument, {}, import("mongoose").DefaultSchemaOptions> & User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        }) | null;
        id: string;
        mongoUserId: string;
        firstName: string | null;
        lastName: string | null;
        fullName: string | null;
        gender: import("./entities/user-profile.entity").Gender | null;
        dateOfBirth: Date | null;
        bio: string | null;
        city: string | null;
        country: string | null;
        profileImg: string | null;
        profileCover: string | null;
        visibility: import("./entities/user-profile.entity").Visibility;
        concertArtist: boolean;
        linkFacebook: string | null;
        linkTwitter: string | null;
        linkInstagram: string | null;
        linkYoutube: string | null;
        linkWebsite: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    uploadProfileImage(mongoUserId: string, filename: string): Promise<{
        profile_img: string;
    }>;
    uploadCoverImage(mongoUserId: string, filename: string): Promise<{
        profile_cover: string;
    }>;
    removeProfileImage(mongoUserId: string): Promise<boolean>;
    removeCoverImage(mongoUserId: string): Promise<boolean>;
    addGalleryItem(mongoUserId: string, title: string, filename: string, status?: any): Promise<Gallery>;
    removeGalleryItem(mongoUserId: string, galleryId: string): Promise<boolean>;
    checkUsername(username: string): Promise<{
        message: string;
    }>;
    private deleteLocalFile;
}
