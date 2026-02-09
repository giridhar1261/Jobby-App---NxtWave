import {FaStar} from 'react-icons/fa'
import {IoLocationSharp} from 'react-icons/io5'
import {BsBriefcaseFill} from 'react-icons/bs'
import './index.css'

const SimilarJobs = props => {
  const {eachJob} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = eachJob
  return (
    <li className="similar-job-container">
      <div className="company-title-rating-container">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          className="job-card-company-logo"
        />
        <div className="title-rating-container">
          <h1 className="title-heading">{title}</h1>
          <div className="rating-container">
            <FaStar className="star-icon" />
            <p className="rating-para">{rating}</p>
          </div>
        </div>
      </div>
      <h1 className="job-details-description-heading">Description</h1>
      <p className="job-details-description-para">{jobDescription}</p>
      <div className="loaction-employment-container">
        <div className="location-container">
          <IoLocationSharp className="loaction-icon" size="20" />
          <p className="loaction-para">{location}</p>
        </div>
        <div className="employment-type-container">
          <BsBriefcaseFill className="loaction-icon" size="20" />
          <p className="loaction-para">{employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobs
