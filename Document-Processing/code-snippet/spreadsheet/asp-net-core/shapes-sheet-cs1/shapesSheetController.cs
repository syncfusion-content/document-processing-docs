public IActionResult Index()
{
    List<object> projectData = new List<object>()
    {
        new { Milestone = "Requirements sign-off", Owner = "Priya", Due = "15-Jan", Progress = "100%" },
        new { Milestone = "Design review", Owner = "Daniel", Due = "12-Feb", Progress = "100%" },
        new { Milestone = "Beta release", Owner = "Mei", Due = "20-Mar", Progress = "70%" },
        new { Milestone = "Customer pilot", Owner = "Carlos", Due = "30-Apr", Progress = "25%" },
        new { Milestone = "General availability", Owner = "Anna", Due = "15-Jun", Progress = "0%" }
    };
    ViewBag.DefaultData = projectData;
    return View();
}
