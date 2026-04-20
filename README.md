# Assignment 4 
## Pair Programming and Test-Driven Development
Due M 4-20 at 11:59pm. Late submission policy: 10 points off if submitted by T 4-21 at noon. This assignment is
to be done in the same teams of two as in the previous assignments.

 Enter both of your names below. If we cannot figure out who did the assignment, we cannot grade it!

### Name:

### Name:
___
## Assignment Details
Use Webstorm to clone this repository on your computer.
* Close any currently open projects.
* Click on `Get from VCS` and enter the URL of your GitHub assignment3 repo
* Select the directory for the repository
* Enter the command `npm install` in a terminal window
* Create Webstorm run configurations for dev and test

### Description
This assignment is to be done in teams of two, either in person, using Code With Me 
(or something similar) or even Zoom if necessary. If doing this online, make certain 
to switch control between the two of you so each person controls the computer and is 
able to enter code directly. Your partner is the same person as in previous assignments.

This assignment requires you to practice pair programming and test-driven development 
similar to what you would encounter in a software company. You will develop the program 
specified below with a pair-programming partner.

### Program Specification
The Bumblors were conquered and made part of the Roman Empire. However, Roman emperors soon 
realized that it was impossible to have Bumblors do anything right. Consequently, Bumblors 
were granted self-government so Roman bureaucrats would stop quitting their jobs.

The Bumblor numerals are represented by the following letters of the alphabet:

 - M = 1000
 - D = 500		
 - C = 100		
 - L = 50	          
 - X = 10	     
 - V = 5		
 - I = 1          
 - O = 0

Bumblor Numeral Rules
1. The following letters – M, C, X, and I – can each be repeated up to 4 times in a row. For example, 
MMMMDCCCC = 4900
2. The following letters – D, L, V – can each appear only once.
3. O can only appear once and by itself.
4. Numbers are represented by the letters from the greatest magnitude down to the least magnitude. In other words, the letter X would never appear before the letters M, D, C or L. The letter C would never appear before M or D. The letters are summed together to determine the value.
5. Bumblor numbers are case sensitive. 
6. The range of numbers that can be represented by Bumblor numerals are the integers from 0 to 4999. Arabic number inputs outside of that range will throw an Error("Out of Bounds").
7. The following situations will throw an Error("Malformed Number") when taking a string input indicating a Bumblor input including, but not limited to, the following below:
   1. Violating the rules above
   2. Leading spaces, trailing spaces, and spaces in the middle of the number 
   3. Dashes (there are no negative numbers)
   4. Periods (there are no decimal numbers)
   5. Characters other than M, C, X, I, D, L, V, and O 
   6. Lowercase characters and punctuation

You will modify this React application template to convert between Arabic integers and the Bumblor
numeral set.
1. BumblorArabicCoverter.ts contains the code you need to write to convert between Arabic and
   Bumblor numbers, which were a confused version of the Roman numeral set
2. BumblorArabicCoverter.test.ts contains the Vitest tests you will write to fully test your code.
   Organize your tests under three test suites:
    1. Conversion tests
    2. Out of Bounds tests
    3. Malformed Numbers tests
3. App.tsx contains a button that when pressed, prompts a user to enter an Arabic number,
   and its equivalent Bumblor number is displayed. You will create a new button that will
   work similarly so that when the user enters a Bumblor number, a message with the equivalent
   Arabic number is displayed.
4. If an error is thrown because of Out of Bounds or Malformed Number, then no message is
   displayed on the web page.

Make sure your BumblorArabic tests are comprehensive as 90 points of this assignment will be the result
of running a test suite against your code. You are not required to test the React component code.

Regular expressions will be useful in your assignment. See https://www.w3schools.com/js/js_regexp.asp
For information and examples on writing Vitest tests, see the following link:
[cs3733-d26 Vitest.docx](cs3733-d26%20Vitest.docx)

### How to begin
Since you are applying TDD, create a list of all the different tests that will be needed before 
you even begin programming. When you start pair programming, one person will write a small test 
while the other person is the navigator. Then the test writer will become navigator while the 
other person becomes the driver who writes the code to pass test. Then switch coding responsibilities 
– tests versus code to pass the tests. This technique is known is Ping-Pong Pair Programming. You do
not have to write tests for the React components.

For information Ping Pong Pair Programming, see the following link:
https://openpracticelibrary.com/practice/ping-pong-programming/ 

___
When you have completed the assignment, make sure to push your repository to your assignment 4 GitHub repository by the deadline.
  It is the responsibility of the teammate who is not pushing to the repository to confirm that the assignment was properly
  submitted. Remember to submit the link to Your GitHub Classroom repo to the Assignment 5 link on Canvas.
