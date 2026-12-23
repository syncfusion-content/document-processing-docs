---
title: Compare Word Documents Using Web API | Syncfusion
description: Compare two Word documents and generate a document with tracked changes using the Syncfusion Word Compare Web API.
platform: document-processing
control: general
documentation: UG
---
# Compare Word Documents Using Syncfusion Web API

The Syncfusion Word Compare Web API compares an original Word document with a revised Word document and returns a Word document in which the differences are marked as tracked changes (insertions and deletions) attributed to the specified author and date/time.

## Compare Word Documents

To compare Word documents, send a request to the /v1/compare/word endpoint, including both Word files as input and the settings as follows:

{% tabs %}

{% highlight c# tabtitle="Curl" %}

curl --location 'http://localhost:8003/v1/compare/word' \
--form 'file1=@Original.docx' \
--form 'file2=@Revised.docx' \
--form 'settings={
  "OriginalFile": "file1",
  "RevisedFile": "file2",
  "OriginalFilePassword": null,
  "RevisedFilePassword": null,
  "Author": "Syncfusion",
  "DateTime": "2025-01-15T10:30:00Z"
}'

{% endhighlight %}

{% highlight javaScript tabtitle="JavaScript" %}

const formdata = new FormData();

formdata.append("file1", originalInput.files[0], "Original.docx");
formdata.append("file2", revisedInput.files[0], "Revised.docx");
formdata.append(
  "settings",
  JSON.stringify({
    OriginalFile: "file1",
    RevisedFile: "file2",
    OriginalFilePassword: null,
    RevisedFilePassword: null,
    Author: "Syncfusion",
    DateTime: "2025-01-15T10:30:00Z"
  })
);

const requestOptions = {
  method: "POST",
  body: formdata,
  redirect: "follow"
};

fetch("http://localhost:8003/v1/compare/word", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

{% endhighlight %}

{% highlight c# tabtitle="C#" %}

var client = new HttpClient();
var request = new HttpRequestMessage(HttpMethod.Post, "http://localhost:8003/v1/compare/word");
var content = new MultipartFormDataContent();
content.Add(new StreamContent(File.OpenRead("Original.docx")), "file1", "Original.docx");
content.Add(new StreamContent(File.OpenRead("Revised.docx")), "file2", "Revised.docx");
var settings = new
{
    OriginalFile = "file1",
    RevisedFile = "file2",
    OriginalFilePassword = (string?)null,
    RevisedFilePassword = (string?)null,
    Author = "Syncfusion",
    DateTime = DateTime.UtcNow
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

N> Both input documents must be in DOCX format. The output is a DOCX file (the original document with the revised document's differences marked as tracked changes).

## Word Compare Settings

**OriginalFile**

Specifies the name of the form field that contains the original Word document.

**RevisedFile**

Specifies the name of the form field that contains the revised Word document, which is compared against the original document.

**OriginalFilePassword**

Specifies the password to open the original Word document if it is password protected. Optional. If not provided or empty, the document is opened without a password.

**RevisedFilePassword**

Specifies the password to open the revised Word document if it is password protected. Optional. If not provided or empty, the document is opened without a password.

**Author**

Specifies the author name associated with the tracked changes in the compared document. Optional. If not provided or empty, the default value "Author" is used.

**DateTime**

Specifies the date and time associated with the tracked changes in the compared document. Optional. If not provided, the current date and time is used.

## Word Compare Job Response

Once the request is sent, it will create a job to compare the Word documents and return the job details as follows:

```
{
    "jobID": "6be827c5-d86d-4fe5-9bd5-c8fd5887a455",
    "status": "requested",
    "createdAt": "2024-05-06T09:39:13.9505828Z"
}
```

## Check Word Compare Job Status

Next, you can retrieve the job status by sending a request to the /v1/compare/status/{jobID} endpoint with the job ID.

{% tabs %}

{% highlight c# tabtitle="Curl" %}

curl --location 'http://localhost:8003/v1/compare/status/6be827c5-d86d-4fe5-9bd5-c8fd5887a455' \
  --output Output.docx

{% endhighlight %}

{% highlight javaScript tabtitle="JavaScript" %}

const requestOptions = {
  method: "GET",
  redirect: "follow"
};

fetch("http://localhost:8003/v1/compare/status/6be827c5-d86d-4fe5-9bd5-c8fd5887a455", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

{% endhighlight %}

{% highlight c# tabtitle="C#" %}

var client = new HttpClient();
var request = new HttpRequestMessage(HttpMethod.Get, "http://localhost:8003/v1/compare/status/6be827c5-d86d-4fe5-9bd5-c8fd5887a455");
var response = await client.SendAsync(request);
response.EnsureSuccessStatusCode();
Console.WriteLine(await response.Content.ReadAsStringAsync());

{% endhighlight %}

{% endtabs %}

You will receive one of the following statuses until the job is completed. Upon completion, you will receive the actual output file.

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
    "message": "Compare settings are not provided"
}
```

N> The Syncfusion Document Processing API is now available as a Docker-based solution. [Try it out](https://hub.docker.com/r/syncfusion/document-processing-apis)
