const quizBank = {
  'Web Development': [
    ['What does an HTTP response usually contain?', ['A status and a response body', 'A CSS stylesheet only', 'A list of installed fonts'], 0, 'A response carries a status and may include data the browser can use.'],
    ['Why use semantic HTML elements?', ['They communicate the meaning and structure of content', 'They automatically write JavaScript', 'They make every page load offline'], 0, 'Semantic elements make page structure clearer to browsers, assistive technology, and people reading the markup.'],
    ['What is a good way to react to a button click in JavaScript?', ['Attach an event listener', 'Rename the button file', 'Add a database column'], 0, 'An event listener lets your code respond when someone interacts with an element.'],
    ['What helps a layout adapt to different screen sizes?', ['Responsive CSS rules and media queries', 'A fixed width for every device', 'A larger image file'], 0, 'Responsive styles let a layout adjust to its available space.'],
    ['Why do developers use version control?', ['To track changes and collaborate safely', 'To compress images automatically', 'To replace browser testing'], 0, 'Version control records changes so work can be reviewed and recovered.'],
  ],
  Python: [
    ['Which Python collection stores values under named keys?', ['A dictionary', 'A string', 'A range'], 0, 'A dictionary maps keys to values, which is useful for structured records.'],
    ['What does a function help you do?', ['Package reusable steps behind a name', 'Install Python automatically', 'Turn every value into text'], 0, 'Functions make useful logic easier to reuse and test.'],
    ['Why use a with statement when opening a file?', ['It closes the file reliably when the block ends', 'It encrypts the file contents', 'It converts the file to JSON'], 0, 'A context manager handles cleanup even when an error occurs.'],
    ['What is an exception handler for?', ['Responding deliberately when an operation fails', 'Making a loop run forever', 'Renaming a variable'], 0, 'Handling expected errors lets a script explain or recover instead of stopping unexpectedly.'],
    ['What is a practical first step when automating a repetitive task?', ['Describe the steps and identify the input and output', 'Run the script on every file immediately', 'Remove all error checks'], 0, 'A clear input, output, and sequence make a small automation safer to build.'],
  ],
  'Data Science': [
    ['Which measure is usually less affected by extreme outliers?', ['The median', 'The maximum', 'The range'], 0, 'The median depends on the middle value, so a very large or small observation affects it less.'],
    ['Which chart is a natural starting point for change over time?', ['A line chart', 'A pie chart with dozens of slices', 'A word cloud'], 0, 'A line chart makes the sequence and direction of change easy to see.'],
    ['What does correlation tell you?', ['That two measures move together, not necessarily why', 'That one measure caused the other', 'That the data has no missing values'], 0, 'Correlation describes an association; it does not establish cause and effect.'],
    ['What is a thoughtful first response to missing data?', ['Inspect how and why values are missing', 'Replace every blank with zero', 'Delete the column without checking'], 0, 'Understanding the pattern helps you choose an appropriate treatment.'],
    ['Why keep a test set separate from model training?', ['To estimate performance on data the model has not seen', 'To make the training set larger', 'To remove the need for validation'], 0, 'A separate test set gives a more honest check of generalization.'],
  ],
  'AI/ML': [
    ['In supervised learning, what does a training example usually include?', ['An input and a known target label', 'A chart title only', 'A random seed without data'], 0, 'Supervised examples pair inputs with known answers the model can learn from.'],
    ['What is a common sign of overfitting?', ['Strong training results but weak results on unseen data', 'The model has no parameters', 'Every prediction is identical by design'], 0, 'Overfitting means the model learned training details that do not generalize well.'],
    ['What is a validation set useful for?', ['Comparing choices while developing a model', 'Replacing all training data', 'Guaranteeing perfect predictions'], 0, 'Validation data helps assess model choices without using the final test set.'],
    ['In a dataset, what is a feature?', ['An input variable used to make a prediction', 'The final report cover', 'A duplicate copy of the label'], 0, 'Features describe information available to a model for prediction.'],
    ['Why compare a model with a simple baseline?', ['To see whether added complexity provides real value', 'To avoid measuring performance', 'To make the dataset smaller'], 0, 'A baseline shows whether a more complex approach improves on a simple reference.'],
  ],
  Java: [
    ['In object-oriented Java, what is a class?', ['A definition used to create objects', 'A running browser tab', 'A package manager'], 0, 'A class describes the fields and behavior that its objects can have.'],
    ['What does encapsulation help a class do?', ['Control access to its internal state', 'Run without a JVM', 'Turn methods into comments'], 0, 'Encapsulation protects internal details and exposes a deliberate interface.'],
    ['What does the JVM do?', ['Runs Java bytecode on a platform', 'Designs Java source files', 'Stores passwords in a browser'], 0, 'The Java Virtual Machine executes bytecode and provides a runtime environment.'],
    ['What does an interface describe?', ['A contract of methods a type can provide', 'A specific image file', 'A variable that must be global'], 0, 'An interface lets different classes promise the same useful behavior.'],
    ['Why handle an exception?', ['To respond clearly to an operation that may fail', 'To skip compiling the program', 'To make every method static'], 0, 'Handling exceptions makes failure paths explicit and easier to manage.'],
  ],
  'UI/UX': [
    ['What does visual hierarchy help someone do?', ['Notice the most important information first', 'Find hidden source code', 'Make every element equally prominent'], 0, 'Hierarchy guides attention through size, position, contrast, and spacing.'],
    ['What is a wireframe most useful for?', ['Planning a screen’s structure before visual polish', 'Measuring network speed', 'Exporting a production database'], 0, 'A wireframe makes layout and content relationships easier to discuss early.'],
    ['What is the goal of a usability test?', ['Observe people trying realistic tasks', 'Ask only whether the colors look trendy', 'Prove that a design cannot be improved'], 0, 'Watching real tasks reveals where an interface is clear or confusing.'],
    ['Why check text and background contrast?', ['To keep content readable for more people', 'To increase the number of page sections', 'To replace meaningful labels'], 0, 'Sufficient contrast improves legibility in different lighting and for people with low vision.'],
    ['How can spacing improve an interface?', ['Show which items belong together', 'Make every screen taller', 'Replace headings and labels'], 0, 'Consistent spacing helps communicate relationships and makes layouts easier to scan.'],
  ],
  Cloud: [
    ['What is a common benefit of cloud services?', ['Provisioning resources when you need them', 'Avoiding all security decisions', 'Running only on one laptop'], 0, 'Cloud services can provide capacity without owning every physical server yourself.'],
    ['Which storage is commonly used for files and media objects?', ['Object storage', 'A CPU register', 'A CSS selector'], 0, 'Object storage is designed for files such as images, documents, and backups.'],
    ['What does a cloud region represent?', ['A geographic area containing cloud infrastructure', 'A user password', 'A programming language'], 0, 'Regions help choose where services and data are hosted.'],
    ['What does autoscaling adjust?', ['The number of resources as demand changes', 'The meaning of application data', 'The color of a dashboard'], 0, 'Autoscaling can add or remove capacity as workload changes.'],
    ['What is the principle of least privilege?', ['Give each identity only the access it needs', 'Share one administrator login', 'Allow every service to change everything'], 0, 'Limited permissions reduce the impact of mistakes and compromised accounts.'],
  ],
  'Cyber Security': [
    ['What does multi-factor authentication add?', ['Another proof of identity beyond a password', 'A second username for every website', 'A public copy of your credentials'], 0, 'A second factor can protect an account even if its password is exposed.'],
    ['What is a useful response to a suspicious email link?', ['Verify the sender and destination before opening it', 'Reply with your password', 'Forward it to every contact'], 0, 'Checking the sender and link can help you avoid phishing attempts.'],
    ['Why use a password manager?', ['To create and store unique, strong passwords', 'To reuse one password everywhere', 'To disable account recovery'], 0, 'A password manager makes unique credentials easier to maintain.'],
    ['Why install security updates?', ['They can fix known weaknesses in software', 'They guarantee no future incidents', 'They replace backups'], 0, 'Updates often include fixes for vulnerabilities that attackers may already know about.'],
    ['What does least privilege mean for an account?', ['It has only the permissions needed for its tasks', 'It can access every file by default', 'It shares access with unknown users'], 0, 'Limiting permissions helps contain the impact of an account issue.'],
  ],
}

const referenceLinks = {
  'Web Development': { label: 'MDN Learn Web Development', url: 'https://developer.mozilla.org/en-US/docs/Learn' },
  Python: { label: 'The Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
  'Data Science': { label: 'Pandas getting started tutorials', url: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/' },
  'AI/ML': { label: 'Scikit-learn user guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
  Java: { label: 'Oracle Java tutorials', url: 'https://docs.oracle.com/javase/tutorial/' },
  'UI/UX': { label: 'Figma resource library', url: 'https://www.figma.com/resource-library/' },
  Cloud: { label: 'AWS getting started', url: 'https://aws.amazon.com/getting-started/' },
  'Cyber Security': { label: 'CISA Secure Our World', url: 'https://www.cisa.gov/secure-our-world' },
}

export function getCourseQuiz(category) {
  const answerPositions = [1, 2, 0, 1, 2]

  return quizBank[category].map(([question, options, correctIndex, explanation], index) => {
    const mixedOptions = [...options]
    const [correctOption] = mixedOptions.splice(correctIndex, 1)
    const mixedCorrectIndex = answerPositions[index]
    mixedOptions.splice(mixedCorrectIndex, 0, correctOption)

    return {
      id: `${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${index + 1}`,
      question,
      options: mixedOptions,
      correctIndex: mixedCorrectIndex,
      explanation,
    }
  })
}

export function getCourseReference(category) {
  return referenceLinks[category]
}

export function getCourseRequirements(course) {
  return [
    course.level === 'Beginner' ? 'No prior experience needed' : `Comfort with ${course.category.toLowerCase()} fundamentals`,
    'A computer with a modern web browser',
    'A little time to practice between lessons',
  ]
}
