"use client"
import ProfilePhotoCard from './ProfilePhotoCard'
import PersonalInformation from './PersonalInformation'
import ChangePassword from './ChangePassword'
import { useAuth } from '@/hook/useAuth';

function ProfileClient() {
  const { user } = useAuth();

   if (!user) {
    return <div>Loading profile...</div>;
  }
  console.log("+++user", user)
  const { profileUrl } = user;
  console.log("+++profileUrl", profileUrl)

  return (
   <div className="flex min-w-0 flex-col gap-5">
      <ProfilePhotoCard imageUrl={profileUrl} />
      <PersonalInformation user={user} />
      <ChangePassword userPassword={user.password} />
    </div>
  )
}

export default ProfileClient
