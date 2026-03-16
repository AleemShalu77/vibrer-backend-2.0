import { Gender, Visibility } from '../entities/user-profile.entity';
export declare class UpdateProfileDto {
    first_name?: string;
    last_name?: string;
    full_name?: string;
    gender?: Gender;
    date_of_birth?: string;
    bio?: string;
    city?: string;
    country?: string;
    visibility?: Visibility;
    concert_artist?: boolean;
    link_facebook?: string;
    link_twitter?: string;
    link_instagram?: string;
    link_youtube?: string;
    link_website?: string;
}
