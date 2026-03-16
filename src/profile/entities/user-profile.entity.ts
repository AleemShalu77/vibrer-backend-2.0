import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other',
}

export enum Visibility {
  PUBLIC = 'Public',
  PRIVATE = 'Private',
}

@Entity('user_profiles')
export class UserProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', name: 'mongo_user_id', unique: true })
  mongoUserId: string;

  @Column({ type: 'varchar', name: 'first_name', nullable: true })
  firstName: string | null;

  @Column({ type: 'varchar', name: 'last_name', nullable: true })
  lastName: string | null;

  @Column({ type: 'varchar', name: 'full_name', nullable: true })
  fullName: string | null;

  @Column({ type: 'enum', enum: Gender, nullable: true })
  gender: Gender | null;

  @Column({ name: 'date_of_birth', type: 'date', nullable: true })
  dateOfBirth: Date | null;

  @Column({ type: 'text', nullable: true })
  bio: string | null;

  @Column({ type: 'varchar', nullable: true })
  city: string | null;

  @Column({ type: 'varchar', nullable: true })
  country: string | null;

  @Column({ type: 'varchar', name: 'profile_img', nullable: true })
  profileImg: string | null;

  @Column({ type: 'varchar', name: 'profile_cover', nullable: true })
  profileCover: string | null;

  @Column({ type: 'enum', enum: Visibility, default: Visibility.PUBLIC })
  visibility: Visibility;

  @Column({ name: 'concert_artist', type: 'boolean', default: false })
  concertArtist: boolean;

  // Socials
  @Column({ type: 'varchar', name: 'link_facebook', nullable: true })
  linkFacebook: string | null;

  @Column({ type: 'varchar', name: 'link_twitter', nullable: true })
  linkTwitter: string | null;

  @Column({ type: 'varchar', name: 'link_instagram', nullable: true })
  linkInstagram: string | null;

  @Column({ type: 'varchar', name: 'link_youtube', nullable: true })
  linkYoutube: string | null;

  @Column({ type: 'varchar', name: 'link_website', nullable: true })
  linkWebsite: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
