$(function() {


    const timestamp = Date.now(); // Current timestamp in milliseconds
    const uniqueIdentifier = timestamp.toString();
    let globalEmailContent = null;

   // This adds a footer to ever page
   var d = new Date ();
   var myYear = d.getFullYear();
   
   $('#feedback').click(function(event) {
    
       event.preventDefault(); // Prevent default link behavior
       addGreyBox(); // Call the addGreyBox method
       
   });

    window.top.$("body").append(`
    <button id="feedbackbutton" style="position: fixed; top: 320px; right: -30px; z-index: 1000; transform: rotate(-90deg); background: #006fbf; border-radius: 4px; width: auto; padding: 5px 10px; border: 1px solid rgb(227, 227, 227); color: rgb(255, 255, 255); font-weight: bold; cursor: pointer;">[+] Feedback</button>
    `);

    window.top.document.getElementById('feedbackbutton').addEventListener("click", function() {
        addGreyBox();
    });

    function addGreyBox() {
        window.top.$(".d2l-body").css("overflow", "hidden");
        window.top.$("body").append(`<div id="greyBox" style="  font-size: 95%;
        padding: 15px;
        width: 95%;
        max-width: 460px;
        max-height: 95vh;
        background: #f2f5f9;
        display: flex;
        flex-direction: column;
        border: 1px solid #eeeeee;
        border-radius: 5px;
        position: fixed;
        top: 10px;
        right: 10px;
        left: auto;
        bottom: auto;
        z-index: 9999;
        color: black;
        text-align: left;
        overflow-y: scroll;
        height: 100vh; /* 80% of the viewport height */
        -webkit-overflow-scrolling: touch; 
        box-sizing: border-box;
        padding-right: 50px; /* Space for the close button */
    ">
        <span class="close-button" onclick="document.getElementById('greyBox').remove();window.top.$('.d2l-body').css('overflow', 'visible');" style="
            position: absolute;
            top: 10px;
            right: 10px;
            cursor: pointer;
            font-size: 1.5rem;
            font-weight: bolder;
            color: #006fbf;
        ">X</span>
        <form id="postForm" style="display: flex; flex-direction: column; gap: 8px;" onsubmit="">
        <h1>Feedback</h1>
        <span>How are we doing? Tell us about your online experience.</span>
        
        <div style="position: relative; display: inline-block;">
        <div id="blueThanks" style="display:none;top:-10px; left:50px; font-family:Lato, san-serif;z-index:2000; position: absolute; background-color: #006fbf; color: white;padding: 20px;  border-radius: 5px;  text-align: center; font-size: 18px;max-width: 500px;margin: 20px auto; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); /* Shadow effect */
        "><strong>Thank you for your feedback!</strong></div>
           
            <div style="position: relative; z-index: 0;">
                <div style="text-align: left;">
                <strong id="redThanks" style="color:Red;display:none;">Thank you for your submission!</strong>
                    Name: <span id="uniqueNameContainer"></span>
                </div>
            </div>
        </div>
        
        <input type="text" id="title" name="title" style="display:none;">
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px;">
            <label for="location" style="margin: 0;">Page URL:</label>
            <textarea id="location" name="location" rows="2" cols="40" wrap="hard" disabled style="font-size: 10px;"></textarea>
        </div>
    
 
        
        <!-- Container for radio buttons and labels -->
        <div style="display: flex; flex-direction: row; align-items: center; gap: 5px;">
            <label style="display: inline-flex; align-items: center; margin: 0; padding: 0;">
                <input type="radio" id="general" name="body" value="General" style="margin: 0; padding: 0; vertical-align: middle;" required>
                <span style="margin-left: 5px;">General</span>
            </label>
        </div>
            <label style="display: inline-flex; align-items: center; margin: 0; padding: 0;">
                <input type="radio" id="featureRequests" name="body" value="Feature Requests" style="margin: 0; padding: 0; vertical-align: middle;" required>
                <span style="margin-left: 5px;">Feature Requests</span>
            </label>
            <label style="display: inline-flex; align-items: center; margin: 0; padding: 0;">
                <input type="radio" id="bugs" name="body" value="Bugs and Performance Problems" style="margin: 0; padding: 0; vertical-align: middle;" required>
                <span style="margin-left: 5px;">Bugs and Performance Problems</span>
            </label>
            <label style="display: inline-flex; align-items: center; margin: 0; padding: 0;">
                <input type="radio" id="courseContent" name="body" value="Comments about Course Content" style="margin: 0; padding: 0; vertical-align: middle;" required>
                <span style="margin-left: 5px;">Comments about Course Content</span>
            </label>
            <label style="display: inline-flex; align-items: center; margin: 0; padding: 0;">
                <input type="radio" id="instructor" name="body" value="Comments about Instructor" style="margin: 0; padding: 0; vertical-align: middle;" required>
                <span style="margin-left: 5px;">Comments about Instructor</span>
            </label>
        </div>
        

        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 1px;">
    <label for="complaint" style="margin: 0;">Details:</label>
    <textarea placeholder="Please provide details here." rows="2" id="complaint" name="complaint" style="margin-top: 2px; margin-bottom: 1px; flex: 1; font-size: 10px;" required></textarea>
</div>
    <div style="display: flex; justify-content: flex-end; gap: 6px; margin-top: 4px;">
        <button type="button" class="cancel-button" style="
            padding: 6px;
            background-color: #f2f5f9;
            color: black;
            border-radius: 4px;
            border: 1px solid #006fbf;
            cursor: pointer;
        " onclick="document.getElementById('greyBox').remove();window.top.$('.d2l-body').css('overflow', 'visible');">Cancel</button>
        <button type="submit" class="send-button" style="
            padding: 6px;
            background-color: #006fbf;
            color: white;
            border-radius: 4px;
            border: 1px solid transparent;
            cursor: pointer;
        ">Send</button>
    </div>
    </form>
    
        <span>If you need immediate assistance, please contact the Online Help Desk. The Help Desk is open from 8:00 a.m. to midnight (Pacific), seven days a week.</span><br>
        </textarea>
        </form>
        <span><strong>Email:</strong><a href="mailto:online@academyart.edu"> online@academyart.edu</a></span>
        <span style=""><strong>Web:</strong><a href="https://helpdesk.academyart.edu/new" target="_blank"> https://helpdesk.academyart.edu/new</a></span>
        <span><strong>Phone:</strong> 415-618-3545</span>
        <span><strong>Toll Free:</strong> 888-431-ARTS (2787)</span>
        </div>`);


        window.top.document.getElementById('greyBox').querySelector("#postForm").addEventListener("submit", async function(event) {
            event.preventDefault(); // Prevent the form from submitting normally
            const title = window.top.document.getElementById('title').value;
            const location = window.top.document.getElementById('location').value;
            const body = window.top.document.querySelector('input[name="body"]:checked').value;
            const complaint = window.top.document.getElementById('complaint').value;
            const uniqueNameContainer = window.top.document.getElementById('uniqueNameContainer').textContent;
            let follow = ''; // Default value if checkbox is not checked
            const followCheckbox = window.top.document.querySelector('input[name="follow"]:checked');
            if (followCheckbox) {
                follow = followCheckbox.value;
            }

            AWS.config.update({
                accessKeyId: '',
                secretAccessKey: '',
                region: 'us-east-1'
            });

            const docClient = new AWS.DynamoDB.DocumentClient();
            const params = {
                TableName: 'formStorage',
                Item: {
                    'PK': 'form',
                    'SK': uniqueIdentifier,
                    'uniqueNameContainer': uniqueNameContainer,
                    'Title': title,
                    'Location': location,
                    'Category': body,
                    'Complaint': complaint,
                    'follow': follow,
                }
            };

            try {
                await docClient.put(params).promise();
                console.log("Success");
            } catch (err) {
                console.log("Error", err);
            }
         

            function removeElementWithDelay(elementId) {
              var element = window.top.document.getElementById(elementId);
          
              if (element) {
                 
                  element.style.opacity = '1';
                  
                  // Wait for a while before removing the element
                  setTimeout(function() {
                      if (element.parentNode) {
                          element.parentNode.removeChild(element);
                          window.top.$(".d2l-body").css("overflow", "visible");
                     
                      }
                  }, 3000); // Delay in milliseconds
              }
          }
          
            //window.top.document.getElementById('greyBox').querySelector("#postForm").reset(); // Clear the form
            
            //window.top.document.getElementById("checkmarkGif").style.display = 'block'
            //window.top.document.getElementById("AnimationCheck").style.display = 'block'
            window.top.document.getElementById("blueThanks").style.display = 'block'
            //window.top.document.getElementById("redThanks").style.display = 'block'

            removeElementWithDelay('greyBox');
            const email = globalEmailContent
            createTicket(uniqueNameContainer, title, location, body, complaint, follow, email);
            

        });

        setTimeout(async () => {
            getEmailDetails();
            try {
                const response = await fetch('https://online.academyart.edu/d2l/api/lp/1.46/users/whoami');
                const data = await response.json();
                const uniqueName = data.UniqueName;
                console.log(uniqueName);
                const title = uniqueName;
                Location = window.top.document.location;
                //Location = window.location;
            //Location = window.location.pathname;
                console.log(location);
                window.top.document.getElementById('greyBox').querySelector('#uniqueNameContainer').textContent = uniqueName;
                window.top.document.getElementById('greyBox').querySelector('#title').value = title;
                window.top.document.getElementById('greyBox').querySelector('#location').value = Location;
            } catch (error) {
                console.error('Fetch error:', error);
            }
        }, 0);
    }


         

async function getEmailDetails() {
    try {
      const response = await fetch('https://online.academyart.edu/d2l/lp/preferences/preferences_main/preferences_main.d2l?ou=6606');
      const html = await response.text();
      
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const z_hElement = doc.getElementById('z_h');
      
      if (z_hElement) {
        globalEmailContent = z_hElement.textContent; // Store the content in a global variable
        console.log(globalEmailContent);
      } else {
        console.log("Element with ID 'z_h' not found.");
        globalEmailContent = null; // Ensure global variable is set to null if not found
      }
    } catch (error) {
      console.error('Error fetching the HTML:', error);
      globalEmailContent = null; // Ensure global variable is set to null on error
    }
  }
  
  // Usage example
  getEmailDetails().then(() => {
    if (globalEmailContent) {
      console.log("Global email content:", globalEmailContent);
      // Use the global email content here
    } else {
      console.log("Global email content is not available.");
    }
  });

    


      
    async function createTicket(uniqueNameContainer, title, location, body, complaint, follow, email) {
        const requestData = {
            name: title,
            subject: complaint,
            description: "Title test",
            email: globalEmailContent,
            category: 13,
            text: 'Category: '+ body +'<br>'+ 'Comment: ' + complaint +'<br>' +'Location: ' +location +'<br>'+ 'Username: '+title
        };

        try {
            const response = await fetch('https://cfjocyqhr4.execute-api.us-east-1.amazonaws.com/create-ticket', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Referer': 'https://cfjocyqhr4.execute-api.us-east-1.amazonaws.com/',
                   
           
           
                },
                body: JSON.stringify(requestData)
            });
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            console.log(data);
        } catch (error) {
            console.error('There was a problem with your fetch operation:', error);
        }
    }

});