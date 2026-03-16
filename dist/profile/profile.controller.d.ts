import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { CreateGalleryDto } from './dto/gallery.dto';
import { CheckUsernameDto } from './dto/check-username.dto';
export declare class ProfileController {
    private readonly profileService;
    constructor(profileService: ProfileService);
    getProfile(req: any): Promise<{
        message: string;
        result: {
            galleries: import("./entities/gallery.entity").Gallery[];
            user_info: (import("mongoose").Document<unknown, {}, import("../auth/schemas/user.schema").UserDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../auth/schemas/user.schema").User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
        };
    }>;
    getProfileById(id: string): Promise<{
        message: string;
        result: {
            galleries: import("./entities/gallery.entity").Gallery[];
            user_info: (import("mongoose").Document<unknown, {}, import("../auth/schemas/user.schema").UserDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../auth/schemas/user.schema").User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
        };
    }>;
    updateProfile(req: any, updateDto: UpdateProfileDto): Promise<{
        message: string;
        result: {
            galleries: import("./entities/gallery.entity").Gallery[];
            user_info: (import("mongoose").Document<unknown, {}, import("../auth/schemas/user.schema").UserDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../auth/schemas/user.schema").User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
        };
    }>;
    uploadProfileImage(req: any, file: Express.Multer.File): Promise<{
        message: string;
        result: {
            profile_img: string;
        };
    }>;
    uploadCoverImage(req: any, file: Express.Multer.File): Promise<{
        message: string;
        result: {
            profile_cover: string;
        };
    }>;
    removeProfileImage(req: any): Promise<{
        message: string;
        result: null;
    }>;
    removeCoverImage(req: any): Promise<{
        message: string;
        result: null;
    }>;
    addGalleryItem(req: any, galleryDto: CreateGalleryDto, file: Express.Multer.File): Promise<{
        message: string;
        result: import("./entities/gallery.entity").Gallery;
    }>;
    removeGalleryItem(req: any, galleryId: string): Promise<{
        message: string;
        result: null;
    }>;
    checkUsername(dto: CheckUsernameDto): Promise<{
        message: string;
        result: null;
    }>;
}
