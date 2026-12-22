---
title: Convert PDF to PowerPoint Using Web API | Syncfusion
description: Convert PDF documents to PowerPoint (PPTX) presentations using the Syncfusion Document Processing Web API. Each PDF page is converted into a slide.
platform: document-processing
control: general
documentation: UG
---
# Convert PDF documents to PowerPoint Using Syncfusion Web API

The Syncfusion PDF to PowerPoint Web API converts a PDF document into a PowerPoint presentation (PPTX).

## Convert PDF to PowerPoint

To convert a PDF document, send a request to the /v1/conversion/pdf-to-powerpoint endpoint with the PDF file and settings in the request body.

{% tabs %}

{% highlight c# tabtitle="Curl" %}

curl --location 'http://localhost:8003/v1/conversion/pdf-to-powerpoint' \
--form 'file=@Input.pdf' \
--form 'settings={
  "File": "file"
}'

{% endhighlight %}

{% highlight javaScript tabtitle="JavaScript" %}

const formdata = new FormData();
formdata.append("file", fileInput.files[0], "Input.pdf");
formdata.append(
  "settings",
  JSON.stringify({
    File: "file"
  })
);

const requestOptions = {
  method: "POST",
  body: formdata,
  redirect: "follow"
};

fetch("http://localhost:8003/v1/conversion/pdf-to-powerpoint", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

{% endhighlight %}

{% highlight c# tabtitle="C#" %}

var client = new HttpClient();
var request = new HttpRequestMessage(HttpMethod.Post, "http://localhost:8003/v1/conversion/pdf-to-powerpoint");
var content = new MultipartFormDataContent();
content.Add(new StreamContent(File.OpenRead("Input.pdf")), "file", "Input.pdf");
var settings = new
{
    File = "file"
};

var json = JsonSerializer.Serialize(settings);
var settingsContent = new StringContent(json, Encoding.UTF8, "application/json");
content.Add(settingsContent, "settings");
request.Content = content;

var response = await client.SendAsync(request);
response.EnsureSuccessStatusCode();
Console.WriteLine(await response.Content.ReadAsStringAsync());

{% endhighlight %}

{% endtabs %}

## PDF to PowerPoint Settings

**File**

Specifies the form field key name of the uploaded PDF file to be converted to PowerPoint. The output contains one slide per PDF page, with the text, images and tables of each page mapped to shapes, pictures and tables on the slide.

## PDF to PowerPoint Job Response

Once the request is sent, a conversion job is created, and the API returns the job details as shown below:

```
{
    "jobID": "6be827c5-d86d-4fe5-9bd5-c8fd5887a455",
    "status": "requested",
    "createdAt": "2024-05-06T09:39:13.9505828Z"
}
```

## Check PDF to PowerPoint Job Status

Use the job ID to check the status by sending a request to the /v1/conversion/status/{jobID} endpoint.

{% tabs %}

{% highlight c# tabtitle="Curl" %}

curl --location 'http://localhost:8003/v1/conversion/status/6be827c5-d86d-4fe5-9bd5-c8fd5887a455' \
  --output Output.pptx

{% endhighlight %}

{% highlight javaScript tabtitle="JavaScript" %}

const requestOptions = {
  method: "GET",
  redirect: "follow"
};

fetch("http://localhost:8003/v1/conversion/status/6be827c5-d86d-4fe5-9bd5-c8fd5887a455", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

{% endhighlight %}

{% highlight c# tabtitle="C#" %}

var client = new HttpClient();
var request = new HttpRequestMessage(HttpMethod.Get, "http://localhost:8003/v1/conversion/status/6be827c5-d86d-4fe5-9bd5-c8fd5887a455");
var response = await client.SendAsync(request);
response.EnsureSuccessStatusCode();
Console.WriteLine(await response.Content.ReadAsStringAsync());

{% endhighlight %}

{% endtabs %}

You will receive one of the following statuses until the job is completed. Upon completion, the generated PowerPoint file is returned.

**Job Statuses:**

- Queued:

```
{
    "jobID": "4b2782b2-9f08-478b-98fc-4464bd219ca0",
    "status": "queued"
}
```
- In Progress:

```
{
    "jobID": "ef0766ab-bc74-456c-8143-782e730a89df",
    "status": "in progress"
}
```
- Error:

```
{
    "jobID": "ef0766ab-bc74-456c-8143-782e730a89df",
    "status": "error",
    "code": "500",
    "message": "Failed to convert the document to PowerPoint"
}
```

N> The Syncfusion Document Processing API is now available as a Docker-based solution. [Try it out](https://hub.docker.com/r/syncfusion/document-processing-apis)

