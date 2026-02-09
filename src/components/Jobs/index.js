import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import Header from '../Header'
import FiltersGroup from '../FiltersGroup'
import Profile from '../Profile'
import JobCard from '../JobCard'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    profile: '',
    apiStatusProfile: apiStatusConstants.initial,
    apiStatusJobs: apiStatusConstants.initial,
    checkboxArray: [],
    checkArrayList: '',
    radioButton: '',
    changeSearchInput: '',
    searchInput: '',
    jobsList: [],
  }
  componentDidMount() {
    this.getProfileDetails()
    this.getJobsDetails()
  }

  getJobsDetails = async () => {
    this.setState({apiStatusJobs: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const {checkArrayList, radioButton, searchInput} = this.state
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${checkArrayList}&minimum_package=${radioButton}&search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        id: each.id,
        jobDescription: each.job_description,
        location: each.location,
        packagePerAnnum: each.package_per_annum,
        rating: each.rating,
        title: each.title,
      }))
      this.setState({
        jobsList: updatedData,
        apiStatusJobs: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatusJobs: apiStatusConstants.failure,
      })
    }
  }

  getProfileDetails = async () => {
    this.setState({apiStatusProfile: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = {
        profileDetails: fetchedData.profile_details,
      }
      const {profileDetails} = updatedData
      const changeProfileDetails = {
        name: profileDetails.name,
        profileImageUrl: profileDetails.profile_image_url,
        shortBio: profileDetails.short_bio,
      }
      this.setState({
        profile: changeProfileDetails,
        apiStatusProfile: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatusProfile: apiStatusConstants.failure})
    }
  }

  renderLoadingView = () => (
    <div className="products-loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  renderProfileFailureView = () => (
    <div className="failure-container">
      <button
        type="button"
        className="retry-button"
        onClick={this.getProfileDetails}
      >
        Retry
      </button>
    </div>
  )

  renderProfileDetails = () => {
    const {apiStatusProfile, profile} = this.state
    switch (apiStatusProfile) {
      case apiStatusConstants.success:
        return <Profile profile={profile} />
      case apiStatusConstants.failure:
        return this.renderProfileFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }
  renderJobsSuccessView = () => {
    const {jobsList} = this.state
    if (jobsList.length > 0) {
      return (
        <ul className="jobs-lists-container">
          {jobsList.map(eachJob => (
            <JobCard eachJob={eachJob} key={eachJob.id} />
          ))}
        </ul>
      )
    } else {
      return (
        <div className="jobs-zero-list-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
            className="no-jobs-image"
          />
          <h1 className="no-jobs-heading">No Jobs Found</h1>
          <p className="no-jobs-para">
            We could not find any jobs. Try other filters.
          </p>
        </div>
      )
    }
  }

  renderJobsFailureView = () => (
    <div className="jobs-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="jobs-failure-image"
      />
      <h1 className="jobs-failure-heading">Oops! Something Went Wrong</h1>
      <p className="jobs-failure-para">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        className="jobs-failure-button"
        onClick={this.getJobsDetails}
      >
        Retry
      </button>
    </div>
  )

  renderJobDetails = () => {
    const {apiStatusJobs} = this.state
    switch (apiStatusJobs) {
      case apiStatusConstants.success:
        return this.renderJobsSuccessView()
      case apiStatusConstants.failure:
        return this.renderJobsFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  checkBoxArray = checkboxElement => {
    const {checkboxArray} = this.state
    if (checkboxArray.includes(checkboxElement)) {
      const checkArray = checkboxArray.filter(each => each !== checkboxElement)
      const checkList = checkArray.join(',')
      this.setState(
        {checkboxArray: [...checkArray], checkArrayList: checkList},
        this.getJobsDetails,
      )
    } else {
      const {checkArrayList} = this.state
      if (checkArrayList === '') {
        const checkList = checkboxElement
        this.setState(
          {
            checkboxArray: [...checkboxArray, checkboxElement],
            checkArrayList: checkList,
          },
          this.getJobsDetails,
        )
      } else {
        const checkList = checkArrayList + ',' + checkboxElement
        this.setState(
          {
            checkboxArray: [...checkboxArray, checkboxElement],
            checkArrayList: checkList,
          },
          this.getJobsDetails,
        )
      }
    }
  }
  radioValue = radioButton => {
    this.setState({radioButton}, this.getJobsDetails)
  }

  onChangeSearchInput = event => {
    this.setState({changeSearchInput: event.target.value})
  }

  setSearchInput = () => {
    const {changeSearchInput} = this.state
    this.setState(
      {searchInput: changeSearchInput, changeSearchInput: ''},
      this.getJobsDetails,
    )
  }

  render() {
    const {changeSearchInput} = this.state
    return (
      <>
        <Header />
        <div className="filters-jobs-container">
          <div className="filters-container">
            <div className="filter-search-input-container">
              <input
                value={changeSearchInput}
                type="search"
                className="search-input"
                placeholder="Search"
                onChange={this.onChangeSearchInput}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-button"
                onClick={this.setSearchInput}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderProfileDetails()}
            <hr />
            <FiltersGroup
              checkBoxArray={this.checkBoxArray}
              radioValue={this.radioValue}
            />
          </div>
          <div className="jobs-container">
            <div className="search-input-container">
              <input
                value={changeSearchInput}
                type="search"
                className="search-input"
                placeholder="Search"
                onChange={this.onChangeSearchInput}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-button"
                onClick={this.setSearchInput}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobDetails()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
