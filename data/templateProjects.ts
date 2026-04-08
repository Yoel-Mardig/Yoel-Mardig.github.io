export interface TemplateProject {
  slug: string
  title: string
  category: 'engineering' | 'data'
  tags: string[]
  introduction: string
  methodology: string
  results: string
  retrospection: string
}

export const templateProjects: TemplateProject[] = [
  {
    slug: 'template-eng-1',
    title: 'Engineering Project Title',
    category: 'engineering',
    tags: ['Tag A', 'Tag B', 'Tag C'],
    introduction:
      'Describe the purpose and context of this project here. What problem were you solving? What was the engineering challenge? What were the objectives and scope? You can replace this entire paragraph with your own content.',
    methodology:
      'Explain the approach you took — the tools, software, standards, and processes used. Walk through the key steps of your workflow, design decisions made, and how you structured the work. Include relevant equations, models, or frameworks if applicable.',
    results:
      'Summarise the key findings and outputs of this project. What did you produce? What were the quantitative results — dimensions, efficiencies, stress values, simulation outputs, or test data? How did the outcome compare against targets or benchmarks?',
    retrospection:
      'Reflect on the project as a whole. What went well? What were the main challenges and how did you overcome them? What would you do differently with more time or resources? What skills or insights did you gain?',
  },
  {
    slug: 'template-eng-2',
    title: 'Engineering Project Title',
    category: 'engineering',
    tags: ['Tag A', 'Tag B'],
    introduction:
      'Describe the purpose and context of this project here. What problem were you solving? What was the engineering challenge? What were the objectives and scope? You can replace this entire paragraph with your own content.',
    methodology:
      'Explain the approach you took — the tools, software, standards, and processes used. Walk through the key steps of your workflow, design decisions made, and how you structured the work.',
    results:
      'Summarise the key findings and outputs of this project. What did you produce? What were the quantitative results — dimensions, efficiencies, stress values, simulation outputs, or test data?',
    retrospection:
      'Reflect on the project as a whole. What went well? What were the main challenges? What would you do differently? What skills or insights did you gain?',
  },
  {
    slug: 'template-eng-3',
    title: 'Engineering Project Title',
    category: 'engineering',
    tags: ['Tag A', 'Tag B', 'Tag C'],
    introduction:
      'Describe the purpose and context of this project here. What problem were you solving? What was the engineering challenge? What were the objectives and scope?',
    methodology:
      'Explain the approach you took — the tools, software, standards, and processes used. Walk through the key steps of your workflow and design decisions made.',
    results:
      'Summarise the key findings and outputs of this project. What were the quantitative results — dimensions, efficiencies, stress values, simulation outputs, or test data?',
    retrospection:
      'Reflect on the project as a whole. What went well? What were the main challenges? What would you do differently? What skills or insights did you gain?',
  },
  {
    slug: 'template-eng-4',
    title: 'Engineering Project Title',
    category: 'engineering',
    tags: ['Tag A', 'Tag B'],
    introduction:
      'Describe the purpose and context of this project here. What problem were you solving? What was the engineering challenge? What were the objectives and scope?',
    methodology:
      'Explain the approach you took — tools, software, standards, and processes used. Walk through the key steps of your workflow and design decisions made.',
    results:
      'Summarise the key findings and outputs. What were the quantitative results — dimensions, efficiencies, simulation outputs, or test data?',
    retrospection:
      'Reflect on the project. What went well? What were the main challenges? What would you do differently? What skills or insights did you gain?',
  },
  {
    slug: 'template-data-1',
    title: 'Data / Computation Project Title',
    category: 'data',
    tags: ['Python', 'pandas', 'Data Viz'],
    introduction:
      'Describe the purpose and context of this project. What data or computational problem were you addressing? What were the goals — analysis, modelling, simulation, or automation? What dataset or system did you work with?',
    methodology:
      'Explain the approach — the tools, libraries, and methods used. How did you acquire, clean, and process the data? What computational methods, algorithms, or models did you apply? Describe the pipeline or workflow.',
    results:
      'Summarise the outputs and findings. What did the analysis reveal? What metrics, charts, or model outputs were produced? How accurate or reliable were the results? Include key numbers where possible.',
    retrospection:
      'Reflect on the project. What worked well in your approach? What limitations did you encounter — in the data, method, or tools? What would you improve? What analytical or technical skills did you develop?',
  },
  {
    slug: 'template-data-2',
    title: 'Data / Computation Project Title',
    category: 'data',
    tags: ['SQL', 'Excel', 'Analysis'],
    introduction:
      'Describe the purpose and context of this project. What data or computational problem were you addressing? What were the goals and what dataset or system did you work with?',
    methodology:
      'Explain the approach — tools, libraries, and methods used. How did you acquire, clean, and process the data? What computational methods or models did you apply?',
    results:
      'Summarise the outputs and findings. What did the analysis reveal? What metrics, charts, or model outputs were produced? Include key numbers where possible.',
    retrospection:
      'Reflect on the project. What worked well? What limitations did you encounter? What would you improve? What skills did you develop?',
  },
]

export function getTemplateProject(slug: string): TemplateProject | undefined {
  return templateProjects.find((p) => p.slug === slug)
}
