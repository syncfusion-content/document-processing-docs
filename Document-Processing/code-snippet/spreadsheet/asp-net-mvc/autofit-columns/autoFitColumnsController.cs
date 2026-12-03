public IActionResult Index()
{
    List<object> data = new List<object>()
    {
        new { Product = "Laptop Stand", Description = "Adjustable aluminum laptop stand with a foldable design.", Quantity = 12, Price = 49.99 },
        new { Product = "Wireless Keyboard", Description = "Compact keyboard with a rechargeable battery and quiet keys.", Quantity = 8, Price = 79.5 },
        new { Product = "USB-C Hub", Description = "Multiport adapter with HDMI, USB, and Ethernet connections.", Quantity = 15, Price = 39.95 },
        new { Product = "Monitor Arm", Description = "Adjustable desk-mounted arm for a single monitor.", Quantity = 6, Price = 119.0 },
        new { Product = "Webcam", Description = "Full HD webcam with a built-in microphone and privacy cover.", Quantity = 10, Price = 64.99 }
    };
    ViewBag.DefaultData = data;
    return View();
}