import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaStar} from 'react-icons/fa'
import {IoLocationSharp} from 'react-icons/io5'
import {BsBriefcaseFill} from 'react-icons/bs'
import {BsBoxArrowUpRight} from 'react-icons/bs'
import SimilarJobs from '../SimilarJobs'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobDataDetails: {},
    apiStatus: apiStatusConstants.initial,
  }
  componentDidMount() {
    this.getJobItemDetails()
  }

  getJobItemDetails = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      const updatedData = {
        jobDetails: fetchedData.job_details,
        similarJobs: fetchedData.similar_jobs.map(each => ({
          companyLogoUrl: each.company_logo_url,
          employmentType: each.employment_type,
          id: each.id,
          jobDescription: each.job_description,
          location: each.location,
          rating: each.rating,
          title: each.title,
        })),
      }
      const {jobDetails} = updatedData
      const updatedJobDetails = {
        companyLogoUrl: jobDetails.company_logo_url,
        companyWebsiteUrl: jobDetails.company_website_url,
        employmentType: jobDetails.employment_type,
        id: jobDetails.id,
        jobDescription: jobDetails.job_description,
        lifeAtCompany: jobDetails.life_at_company,
        location: jobDetails.location,
        packagePerAnnum: jobDetails.package_per_annum,
        rating: jobDetails.rating,
        skills: jobDetails.skills.map(each => ({
          imageUrl: each.image_url,
          name: each.name,
        })),
        title: jobDetails.title,
      }
      const {lifeAtCompany} = updatedJobDetails
      const updatedLifeAtCompany = {
        description: lifeAtCompany.description,
        imageUrl: lifeAtCompany.image_url,
      }
      const updatedJobDetailsData = {
        companyLogoUrl: updatedJobDetails.companyLogoUrl,
        companyWebsiteUrl: updatedJobDetails.companyWebsiteUrl,
        employmentType: updatedJobDetails.employmentType,
        id: updatedJobDetails.id,
        jobDescription: updatedJobDetails.jobDescription,
        lifeAtCompany: updatedLifeAtCompany,
        location: updatedJobDetails.location,
        packagePerAnnum: updatedJobDetails.packagePerAnnum,
        rating: updatedJobDetails.rating,
        skills: updatedJobDetails.skills,
        title: updatedJobDetails.title,
      }
      const updatedJobData = {
        jobDetails: updatedJobDetailsData,
        similarJobs: updatedData.similarJobs,
      }
      this.setState({
        jobDataDetails: updatedJobData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderLoadingView = () => (
    <div className="products-loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  renderJobSuccessDetails = () => {
    const {jobDataDetails} = this.state
    const {jobDetails, similarJobs} = jobDataDetails
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
      skills,
      title,
    } = jobDetails
    return (
      <div>
        <div className="job-details-container">
          <div className="company-title-rating-container">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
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
          <div className="description-heading-visit-url-container">
            <h1 className="job-details-description-heading">Description</h1>
            <a
              href={companyWebsiteUrl}
              target="_blank"
              className="anchor-element"
            >
              Visit <BsBoxArrowUpRight className="visit-icon" size="18" />
            </a>
          </div>
          <p className="job-details-description-para">{jobDescription}</p>
          <h1 className="skills-heading">Skills</h1>
          <ul className="skills-lists-container">
            {skills.map(eachSkill => (
              <li className="skill-list-container" key={eachSkill.name}>
                <img
                  src={eachSkill.imageUrl}
                  alt={eachSkill.name}
                  className="skill-image"
                />
                <p className="skill-para">{eachSkill.name}</p>
              </li>
            ))}
          </ul>
          <div className="life-at-company-container">
            <div>
              <h1 className="life-at-company-heading">Life at Company</h1>
              <p className="life-at-company-para">
                {lifeAtCompany.description}
              </p>
            </div>
            <img src={lifeAtCompany.imageUrl} alt="life at company" />
          </div>
        </div>
        <h1 className="similar-heading">Similar Jobs</h1>
        <ul className="similar-jobs-lists-container">
          {similarJobs.map(eachJob => (
            <SimilarJobs eachJob={eachJob} key={eachJob.id} />
          ))}
        </ul>
      </div>
    )
  }

  renderJobFailure = () => (
    <div className="job-details-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="job-details-failure-image"
      />
      <h1 className="job-details-heading">Oops! Something Went Wrong</h1>
      <p className="job-details-para">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        className="job-details-failure-button"
        onClick={this.getJobItemDetails}
      >
        Retry
      </button>
    </div>
  )

  renderJobDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobSuccessDetails()
      case apiStatusConstants.failure:
        return this.renderJobFailure()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <div>
        <Header />
        <div className="job-details-main-container">
          {this.renderJobDetails()}
        </div>
      </div>
    )
  }
}

export default JobItemDetails
