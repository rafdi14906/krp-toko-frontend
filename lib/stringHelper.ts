export const getInitials = (fullName: string) : string => {
  // Trim whitespace from the beginning and end of the string
  const trimmedName = fullName.trim(); 
  
  // Split the string into an array of words based on spaces
  const nameParts = trimmedName.split(' '); 
  
  // Initialize an empty string to store the initials
  let initials = ''; 

  // Iterate through each word in the name parts array
  for (let i = 0; i < nameParts.length; i++) {
    // Check if the word is not empty
    if (nameParts[i].length > 0) { 
      // Append the first character of the word (converted to uppercase) to the initials string
      initials += nameParts[i].charAt(0).toUpperCase(); 
    }
  }
  return initials;
};