export declare enum Gender {
    MALE = "Male",
    FEMALE = "Female",
    OTHER = "Other"
}
export declare enum Visibility {
    PUBLIC = "Public",
    PRIVATE = "Private"
}
export declare class UserProfile {
    id: string;
    mongoUserId: string;
    firstName: string | null;
    lastName: string | null;
    fullName: string | null;
    gender: Gender | null;
    dateOfBirth: Date | null;
    bio: string | null;
    city: string | null;
    country: string | null;
    profileImg: string | null;
    profileCover: string | null;
    visibility: Visibility;
    concertArtist: boolean;
    linkFacebook: string | null;
    linkTwitter: string | null;
    linkInstagram: string | null;
    linkYoutube: string | null;
    linkWebsite: string | null;
    createdAt: Date;
    updatedAt: Date;
}
