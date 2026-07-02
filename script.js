function showMessage()
{
    let name = document.getElementById("name").value;

    if(name=="")
    {
        alert("Please enter your name");
    }
    else
    {
        alert("Thank you " + name + "! Your message has been submitted successfully.");
    }
}