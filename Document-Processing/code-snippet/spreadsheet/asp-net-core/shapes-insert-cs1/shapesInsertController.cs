public IActionResult Index()
{
    List<object> salesData = new List<object>()
    {
        new { Region = "North", Q1 = 245000, Q2 = 268000, Q3 = 291000, Q4 = 322000 },
        new { Region = "South", Q1 = 198000, Q2 = 214000, Q3 = 236000, Q4 = 259000 },
        new { Region = "East", Q1 = 276000, Q2 = 301000, Q3 = 318000, Q4 = 347000 },
        new { Region = "West", Q1 = 312000, Q2 = 339000, Q3 = 365000, Q4 = 401000 },
        new { Region = "Central", Q1 = 164000, Q2 = 181000, Q3 = 195000, Q4 = 214000 }
    };
    ViewBag.DefaultData = salesData;
    return View();
}
