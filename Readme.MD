# Document Comparison and Plagiarism Detection Tool

Developed a local tool for comparing documents against each other to detect plagiarism. It categorizes documents into low, medium, and high-risk levels through line-by-line analysis.

This project provides a simple interface to upload and compare multiple text-based documents. Each document is evaluated against others, and similarity levels are calculated based on overlapping lines and patterns. The goal of the project is to help identify potential content overlap in academic or internal documents in a structured and understandable way.

## Project Structure

```
project/
│── src/
│   ├── components/
│   ├── utils/
│   ├── styles/
│   └── main logic files
│── public/
│── package.json
│── package-lock.json
│── configuration files
```

The core logic handles document input, comparison processing, and result classification. Supporting files manage the interface, data flow, and local execution setup.

## How It Works

* Multiple documents are selected or uploaded locally
* Each document is compared line-by-line with others
* Similarity levels are calculated based on matching content
* Results are grouped into low, medium, and high-risk plagiarism categories
* A clear comparison summary is generated for review

## Technologies Used

* JavaScript
* Local file handling
* Text processing and comparison logic
* Package-based build and execution environment

## How to Run the Project

1. Install dependencies

   ```
   npm install
   ```
2. Start the project locally

   ```
   npm run dev
   ```
3. Open the local address shown in the terminal to use the tool

## Use Cases

* Academic assignment comparison
* Internal document verification
* Preliminary plagiarism screening before submission
