---
title: Convert Excel to Markdown Using Web API | Syncfusion
description: Convert Excel workbooks (XLSX, XLS, CSV) to Markdown using the Syncfusion Web API. Each worksheet is converted into a heading followed by a Markdown table.
platform: document-processing
control: general
documentation: UG
---
# Convert Excel workbooks to Markdown Using Syncfusion Web API

The Syncfusion Excel to Markdown Web API converts an Excel workbook into a Markdown file.

## Convert Excel to Markdown

To convert an Excel workbook, send a request to the /v1/conversion/excel-to-markdown endpoint with the Excel file and settings in the request body.

{% tabs %}

{% highlight c# tabtitle="Curl" %}

curl --location 'http://localhost:8003/v1/conversion/excel-to-markdown' \
--form 'file=@Input.xlsx' \
--form 'settings={
  "File": "file",
  "Password": null
}'

{% endhighlight %}

{% highlight javaScript tabtitle="JavaScript" %}

const formdata = new FormData();
formdata.append("file", fileInput.files[0], "Input.xlsx");
formdata.append(
  "settings",
  JSON.stringify({
    File: "file",
    Password: null
  })
);

const requestOptions = {
  method: "POST",
  body: formdata,
  redirect: "follow"
};

fetch("http://localhost:8003/v1/conversion/excel-to-markdown", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

{% endhighlight %}

{% highlight c# tabtitle="C#" %}

var client = new HttpClient();
var request = new HttpRequestMessage(HttpMethod.Post, "http://localhost:8003/v1/conversion/excel-to-markdown");
var content = new MultipartFormDataContent();
content.Add(new StreamContent(File.OpenRead("Input.xlsx")), "file", "Input.xlsx");
var settings = new
{
    File = "file",
    Password = (string?)null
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

## Excel to Markdown Settings

**File**

Specifies the form field key name of the uploaded Excel file to be converted to Markdown. XLSX, XLS and CSV files are supported. Each worksheet is converted into a heading followed by a table.

**Password**

Specifies the password to open a protected input Excel document. Optional. Not applicable to CSV files.

## Excel to Markdown Job Response

Once the request is sent, a conversion job is created, and the API returns the job details as shown below:

```
{
    "jobID": "6be827c5-d86d-4fe5-9bd5-c8fd5887a455",
    "status": "requested",
    "createdAt": "2024-05-06T09:39:13.9505828Z"
}
```

## Check Excel to Markdown Job Status

Use the job ID to check the status by sending a request to the /v1/conversion/status/{jobID} endpoint.

{% tabs %}

{% highlight c# tabtitle="Curl" %}

curl --location 'http://localhost:8003/v1/conversion/status/6be827c5-d86d-4fe5-9bd5-c8fd5887a455' \
  --output Output.md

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

You will receive one of the following statuses until the job is completed. Upon completion, the generated Markdown file is returned.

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
    "message": "Failed to convert the document to Markdown"
}
```

N> The Syncfusion Document Processing API is now available as a Docker-based solution. [Try it out](https://hub.docker.com/r/syncfusion/document-processing-apis)

