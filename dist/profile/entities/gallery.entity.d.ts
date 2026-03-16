import { UserProfile } from './user-profile.entity';
export declare enum GalleryStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    DISABLED = "disabled"
}
export declare class Gallery {
    id: string;
    profile: UserProfile;
    profileId: string;
    title: string;
    mediaUrl: string;
    status: GalleryStatus;
    createdAt: Date;
    updatedAt: Date;
}
