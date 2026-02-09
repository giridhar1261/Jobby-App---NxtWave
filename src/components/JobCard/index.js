import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import {IoLocationSharp} from 'react-icons/io5'
import {BsBriefcaseFill} from 'react-icons/bs'
import './index.css'

const JobCard = props => {
  const {eachJob} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    id,
    packagePerAnnum,
    rating,
    title,
  } = eachJob
  return (
    <Link className="link-element" to={`/jobs/${id}`}>
      <li className="job-card-container">
        <div className="company-title-rating-container">
          <img
            src={companyLogoUrl}
            alt="company logo"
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
        <div className="location-employment-salary-container">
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
          <p className="salary-para">{packagePerAnnum}</p>
        </div>
        <hr />
        <h1 className="description-heading">Description</h1>
        <p className="description-para">{jobDescription}</p>
      </li>
    </Link>
  )
}
export default JobCard
