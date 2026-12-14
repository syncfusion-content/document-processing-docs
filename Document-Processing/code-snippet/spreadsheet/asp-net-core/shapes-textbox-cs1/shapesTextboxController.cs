public IActionResult Index()
{
    List<object> invoiceData = new List<object>()
    {
        new Dictionary<string, object> { { "Item", "Annual license - Pro" }, { "Qty", 10 }, { "Unit price", 480 }, { "Amount", 4800 } },
        new Dictionary<string, object> { { "Item", "Priority support" }, { "Qty", 10 }, { "Unit price", 120 }, { "Amount", 1200 } },
        new Dictionary<string, object> { { "Item", "Onboarding workshop" }, { "Qty", 2 }, { "Unit price", 750 }, { "Amount", 1500 } },
        new Dictionary<string, object> { { "Item", "Training seats" }, { "Qty", 5 }, { "Unit price", 90 }, { "Amount", 450 } }
    };
    ViewBag.DefaultData = invoiceData;
    return View();
}
