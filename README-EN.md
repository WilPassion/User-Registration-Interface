# Project 1 (Sprint 1) - Artificial Intelligence

                                                  USER REGISTRATION INTERFACE SYSTEM

This project – developed as part of Project 1 evaluation at Compass UOL – is a user registration system developed with HTML, CSS and JavaScript, using the localStorage on the browser for data persistence.

* To access the **Portuguese** version of this document [click here](./README.md).

* Developer: ***William Santos***

------------------------------------------------------------------------------------------------

> ### **📁 Folders and Files Structure:**  
> 
> 📁 **sprint-1-july/** → index.html | read-data.html | README.md | README-EN.md    
> |  
> 📁 **css/** → style.css    
> |  
> 📁 **scripts/** → index.js | read-data.js  
> |  
> 📁 **assets/** → compass-logo.png | READ-data.png | know_how-create-page1.png | know_how-create-page2.png | know_how-create-page3.png | know_how-read_data-page1.png  
> 

> ### 🛠️ **Project Development:**
> 
> The project was developed targeting the creation of a simple user registration and visualization system using technologies such as HTML, CSS, and JavaScript.
>
> * The application structure is set into two HTML pages, each using separated JS scripts in order to avoid inconsistencies:
>
>   **1) index.html ⟺ index.js:** user registration form;  
>   **2) read-data.html ⟺ read-data.js:** display the registered data.
>
> * The data is stored in the browser's localStorage for persistence.
>
> * During development, best coding practices were applied, such as:  
>   **1)** Organizing files into folders -> assets, scripts and css.  
>   **2)** Separation of concerns -> HTML for structure, CSS for styling and Javascript for logic concerns.  
>   **3)** Using addEventListener for event handling.  
>   **4)** Implementing confirmation through confirm() to update records.  
>   **5)** Use of arrow functions:  
>   * A more modern and recommended pattern for small, contextual functions.  
>   * Automatically captures data from the DOM, with no need to pass parameters.  
>   * More concise, focused solely on object creation.  
>   * Does not include methods within the object, maintaining single responsibility - create and return the object.  

> ### ⚠️ **Challenges Faced:**
> 
> During the development of the project, some challenges were faced:
> 
> * Understanding how to handle localStorage and its data structure.
> 
> * Dealing with the DOM to dynamically create table rows based on the stored data.
> 
> * Implementing a confirmation prompt before updating the users records.
> 
> * Ensuring both HTML pages are responsive and adaptable to smaller screen sizes devices.
> 
> * JavaScript being a new concept for the developer made the implementation more challenging and exciting.

> ### 🚀 **How to Use the System:**
> 
> ⇨ Clone or download this repository to your machine.  
> 
> ⇨ Open the **index.html** file in a browser.  
> 
> ⇨ Fill out the form with user data and click the **"Submit"** button to save the information to localStorage:  
> 
> <img align="center" src="assets/know_how-create-page1.png" alt="know_how-create-page1" width="750">  
> 
> ------------------------------------------------------------------------------------------------
> 
> ⇨ A dialog box will appear indicating that the operation was successfully completed!
> 
> <img align="center" src="assets/know_how-create-page2.png" alt="know_how-create-page2" width="750">  
> 
> ------------------------------------------------------------------------------------------------
> 
> ⇨ Using the "National ID" field in the form, a check is applied in the localStorage. If the user is already registered, a pop-up will appear with the option to **update** the record where you can choose to confirm or cancel the action:
> 
> <img align="center" src="assets/know_how-create-page3.png" alt="know_how-create-page3" width="750">  
> 
> ------------------------------------------------------------------------------------------------
> 
> ⇨ To view the saved data, click on the icon located at the top right-corner of the screen:
> 
> <img align="center" src="assets/know_how-read_data-page1.png" alt="know_how-read_data-page1" width="750">  
> 
> ------------------------------------------------------------------------------------------------
> 
> ⇨ The registered data will be displayed in table format placed on the page, as shown below:
> 
> <img align="center" src="assets/know_how-read_data-page2.png" alt="know_how-read_data-page2" width="750">  
> 
> ------------------------------------------------------------------------------------------------
> 
> ⇨ If you wish to delete saved records, select the users and confirm by clicking the "Delete Selected" button:
> 
> <img align="center" src="assets/know_how-delete_data-page1.png" alt="know_how-delete_data-page1" width="750">  
> ------------------------------------------------------------------------------------------------