import './index.css'

const Profile = props => {
  const {profile} = props
  const {name, profileImageUrl, shortBio} = profile
  return (
    <div className="profile-container">
      <img src={profileImageUrl} alt="profile" />
      <h1 className="profile-heading">{name}</h1>
      <p className="profile-para">{shortBio}</p>
    </div>
  )
}

export default Profile
