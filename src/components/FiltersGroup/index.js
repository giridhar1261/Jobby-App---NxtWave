import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const FiltersGroup = props => {
  const {radioValue, checkBoxArray} = props
  const addSalaryRange = event => {
    radioValue(event.target.value)
  }
  const addEmploymentType = event => {
    checkBoxArray(event.target.value)
  }
  return (
    <div>
      <div className="employment-container">
        <h1 className="employment-list-heading">Type of Employment</h1>
        <ul className="checkbox-container">
          {employmentTypesList.map(eachEmployment => (
            <li
              className="list-container"
              key={eachEmployment.employmentTypeId}
            >
              <input
                type="checkbox"
                id={eachEmployment.employmentTypeId}
                value={eachEmployment.employmentTypeId}
                onChange={addEmploymentType}
              />
              <label
                htmlFor={eachEmployment.employmentTypeId}
                className="label-element"
              >
                {eachEmployment.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
      <hr />
      <div className="employment-container">
        <h1 className="employment-list-heading">Salary Range</h1>
        <ul className="checkbox-container">
          {salaryRangesList.map(eachSalary => (
            <li className="list-container" key={eachSalary.salaryRangeId}>
              <input
                type="radio"
                id={eachSalary.salaryRangeId}
                name="radio"
                value={eachSalary.salaryRangeId}
                onChange={addSalaryRange}
              />
              <label
                htmlFor={eachSalary.salaryRangeId}
                className="label-element"
              >
                {eachSalary.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default FiltersGroup
