import { about, education, profile, projects, skillGroups } from '../src/content.js'

const errors = []

const requireText = (value, path) => {
  if (typeof value !== 'string' || value.trim() === '') {
    errors.push(`${path} must be a non-empty string.`)
  }
}

requireText(profile.name, 'profile.name')
requireText(profile.title, 'profile.title')
requireText(profile.email, 'profile.email')
requireText(about.heading, 'about.heading')

if (!Array.isArray(education)) errors.push('education must be an array.')
if (!Array.isArray(skillGroups)) errors.push('skillGroups must be an array.')

if (!Array.isArray(projects)) {
  errors.push('projects must be an array.')
} else {
  projects.forEach((project, index) => {
    requireText(project.title, `projects[${index}].title`)
    requireText(project.description, `projects[${index}].description`)
    if (!Array.isArray(project.technologies)) {
      errors.push(`projects[${index}].technologies must be an array.`)
    }
  })
}

if (errors.length > 0) {
  console.error('Content check failed:')
  errors.forEach((error) => console.error(`  - ${error}`))
  process.exitCode = 1
} else {
  console.log(`Content check passed: ${education.length} education item(s), ${skillGroups.length} skill group(s), and ${projects.length} project(s).`)
}
