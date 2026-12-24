const articlesData = [
    {
        id: "1001",
        title: "Custom Quick Link Widget",
        category: "Tutorial",
        excerpt: "Built a custom ServiceNow Quick Link widget that transforms standard links into vibrant, center-aligned interactive cards.",
        tags: ["Custom Widget","Quick Links","Employee Center"],
        date: "2025-06-28",
        views: 920,
        created: "2025-06-28T11:00:00Z",
        content: `

**Author: Rohan Aditya**

### Key Points Covered
- Creating custom widgets in ServiceNow  Provider Notification Configuration
- Adding quick navigation features  
- Transforming ordinary links into vibrant, center-aligned cards  

Here’s how I built a custom ServiceNow widget that transforms ordinary links into vibrant, center-aligned cards.  
Stylish? Absolutely.  
Overengineered? Maybe.

---

## Steps to Create this Custom Quick Link Widget

1. From the **All** menu, navigate to **Service Portal > Widgets**.  
2. In the widget list, search for **"Quick Links"** and open its record.  
3. Click the **Clone** button in the top-right corner. This creates **"Copy of Quick Links"**.  
4. Update the cloned widget’s **Name**, **ID**, and **Description**.  
5. Update the following sections:
   - HTML Template  
   - CSS  
   - Server Script  
   - Client Script  
6. Alternatively, import the pre-configured XML file to apply the layout instantly.

⬇ Download Widget XML

---

## HTML Template

\`\`\`html
<!-- Quick Link Card -->
<div class="all-card-container">
  <a class="quick-links card"
     aria-labelledby="{{data.instanceId}}-quick-link"
     id="{{data.instanceId}}-quick-link"
     ng-href="{{data.json_data[0].url}}"
     ng-click="clicked(data.json_data[0])"
     ng-attr-target="{{data.json_data[0].target}}"
     tabindex="0">

    <div class="circle">
      <div class="icon" 
           ng-if="data.json_data[0].icon && data.json_data[0].icon.length"
           style="background-image: url({{data.json_data[0].icon}});"></div>
    </div>

    <div class="overlay"></div>

    <p class="card-title">{{data.title}}</p>
    <p class="card-description">{{data.short_description}}</p>

  </a>
</div>
\`\`\`

---

## CSS Styling

\`\`\`css
.quick-links {
  --bg-color: #DCE9FF;
  --bg-color-light: #f1f7ff;
  --text-color-hover: #4C5656;
  --box-shadow-color: rgba(220, 233, 255, 0.48);
}

.all-card-container {
  display: flex;
  justify-content: center;
  width: 260px;
  margin: auto;
  margin-top: -8rem;
}

.quick-links.card {
  width: 250px;
  height: 321px;
  background: #fff;
  border: none;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  transition: all 0.3s ease-out;
  text-decoration: none;
  border-radius: 5px;
}

.quick-links.card:hover {
  transform: translateY(-25px) scale(1.005) translateZ(0);
  box-shadow: 0 24px 36px rgba(0,0,0,0.11),
              0 24px 46px var(--box-shadow-color);
}
\`\`\`

---

## Server Script

\`\`\`javascript
(function () {
    data.instanceId = $sp.getDisplayValue("sys_id");
    var quickLinkId = $sp.getParameter("quick_link_id");
    var pageId = $sp.getParameter("id");

    var quickLinkUtil = new sn_ex_sp.QuickLinkUtil();

    data.title = (options && options.title) ? options.title : "";
    data.short_description = (options && options.short_description) ? options.short_description : "";
    var selectedQuickLink = (options && options.select_a_quick_link) ? options.select_a_quick_link : "";

    if (quickLinkId && pageId === "quick_link_preview") {
        data.json_data = quickLinkUtil.fetchQuicklinksForHomePage(quickLinkId, data.instanceId);
    } else if (selectedQuickLink) {
        data.json_data = quickLinkUtil.fetchQuicklinksForHomePage(selectedQuickLink, data.instanceId);
    } else {
        var gr = new GlideRecord('sn_ex_sp_quick_link');
        gr.orderBy('sys_created_on');
        if (gr.query() && gr.next()) {
            selectedQuickLink = gr.sys_id.toString();
            data.json_data = quickLinkUtil.fetchQuicklinksForHomePage(selectedQuickLink, data.instanceId);
        } else {
            data.json_data = [];
        }
    }

    if (!data.title && selectedQuickLink) {
        var grTitle = new GlideRecord('sn_ex_sp_quick_link');
        if (grTitle.get(selectedQuickLink)) {
            data.title = grTitle.name.toString();
        }
    }

    if (input && input.action === "openGuidedhelp" && input.guidedHelpId) {
        var portal = $sp.getPortalRecord();
        data.pageId = $sp.getParameter("id") ? $sp.getParameter("id") : (portal && portal.homepage.getDisplayValue());
        data.guidedHelpResponse = quickLinkUtil.handleGuidedHelpClick(input.guidedHelpId, data.pageId, "quick_link");
    }
})();
\`\`\`

---

## Client Script

\`\`\`javascript
api.controller = function($scope, $timeout, $window) {
    var c = this;
    $scope.isLoading = false;

    $scope.clicked = function(item) {
        if (item.type === "guided_help") {
            c.server.get({
                action: "openGuidedhelp",
                guidedHelpId: item.guided_help
            }).then(function(resp) {
                $timeout(function() {
                    $window.open(resp.data.guidedHelpResponse.url, "_self");
                });
            });
        }
    };

    c.asyncGet = function() {
        $scope.isLoading = true;
        c.data.action = "loadData";
        c.server.update().then(function() {
            $scope.isLoading = false;
        });
    };

    if (c.data.load_config === "async") {
        setTimeout(c.asyncGet);
    }
};
\`\`\`

---

## Final Result

You’ll get a responsive set of colorful cards centered on the page.  
Each card links to a different ServiceNow page or resource.

<div class="blog-image">
<img src="images/b1img1.png" alt="Quick Links Widget Before Hover" />
</div>

<div class="blog-image">
  <img src="images/b1img2.png" alt="Quick Links Widget After Hover" />
</div>

This widget works especially well on **Employee Center portals**.

© 2026 Rohan Aditya`
    },
    {
        id: "1002",
        title: "Show Table Data in Modal – Native UI",
        category: "Tutorial",
        excerpt: "Learn how to fetch dynamic table data and display it inside a GlideModal using UI Actions, UI Pages, and GlideAjax in ServiceNow.",
        tags: ["GlideModal","UI Page","GlideAjax"],
        date: "2025-07-02",
        views: 890,
        created: "2025-07-02T10:30:00Z",
        content: `

**Author: Rohan Aditya**

## Key Points Covered

- Fetching table data dynamically  
- Displaying records inside a modal  
- Using GlideModal with UI Page  
- GlideAjax + Script Include integration  
---

## Create the UI Action

**Navigation:** All > System UI > UI Actions > New  

**Configuration:**

- Name: Show table data  
- Table: Any table (or Global)  
- Action name: show_pop_up  
- Onclick: openModal();  

### Script

\`\`\`javascript
function openModal() {
  var gm = new GlideModal("list_on_popup_page");
  gm.setTitle("Table Data");
  gm.render();
}
\`\`\`

---

## Create the UI Page

**Navigation:** All > System UI > UI Pages > New  

**Configuration:**

- Name: list_on_popup_page  
- Application: Global (or your scoped app)  
- Category: General  

---

### HTML

\`\`\`xml
<?xml version="1.0" encoding="utf-8" ?>
<j:jelly trim="false" xmlns:j="jelly:core" xmlns:g="glide">
  <html>
  <head>
    <style>
      table { border-collapse: collapse; width: 100%; }
      th, td { border: 1px solid #ddd; padding: 8px; }
      th { background-color: #f2f2f2; }
    </style>
  </head>
  <body>
    <p id="err_message" style="display:none; color:red;"></p>

    <label>Select a Table</label>
    <g:ui_reference name="target_table_pick" table="sys_db_object" />

    <button onclick="return onShowList();">Show List</button>

    <div id="listContainer" style="margin-top: 20px;"></div>
  </body>
  </html>
</j:jelly>
\`\`\`

---

### Client Script (UI Page)

\`\`\`javascript
function onShowList() {
  clearErr();

  var sysId = gel('target_table_pick').value.trim();
  if (!sysId) {
    $j("#err_message").html("Please select a table.").show();
    return false;
  }

  var ga = new GlideAjax('GetTableRecordsAJAX');
  ga.addParam('sysparm_name', 'getRecords');
  ga.addParam('sysparm_table_sysid', sysId);

  ga.getXMLAnswer(function(response) {
    $j('#listContainer').html(response);
  });

  return false;
}

function clearErr() {
  $j("#err_message").hide().html("");
}
\`\`\`

---

## Create the Script Include

**Navigation:** All > System Definition > Script Includes > New  

**Configuration:**

- Name: GetTableRecordsAJAX  
- Client Callable: True  

\`\`\`javascript
var GetTableRecordsAJAX = Class.create();
GetTableRecordsAJAX.prototype = Object.extendsObject(AbstractAjaxProcessor, {

  getRecords: function() {

    var sysId = this.getParameter('sysparm_table_sysid');
    var gr = new GlideRecord('sys_db_object');

    if (!gr.get(sysId)) {
      return "<p>Invalid sys_id.</p>";
    }

    var tableName = gr.getValue('name');
    var grData = new GlideRecord(tableName);

    grData.setLimit(5);
    grData.query();

    var html = "<table><tr>";

    if (grData.isValidField('number')) html += "<th>number</th>";
    if (grData.isValidField('name')) html += "<th>name</th>";
    if (grData.isValidField('short_description')) html += "<th>short_description</th>";
    if (grData.isValidField('state')) html += "<th>State</th>";

    html += "</tr>";

    while (grData.next()) {
      html += "<tr>";

      if (grData.isValidField('number'))
        html += "<td>" + grData.getValue('number') + "</td>";

      if (grData.isValidField('name'))
        html += "<td>" + grData.getValue('name') + "</td>";

      if (grData.isValidField('short_description'))
        html += "<td>" + grData.getValue('short_description') + "</td>";

      if (grData.isValidField('state'))
        html += "<td>" + grData.getDisplayValue('state') + "</td>";

      html += "</tr>";
    }

    html += "</table>";

    return html;
  }
});
\`\`\`

---

## How It Works

✔️ Click the UI Action → Opens a GlideModal with your UI Page.  

✔️ Pick any table → Click **Show List** → Data displays dynamically inside the modal.  

✔️ No page reloads — Everything runs using **GlideAjax + Jelly + Client Script**.

---

## Result

Here’s how the final modal looks when you run it:

<div class="blog-image">
<img src="images/modal1.png" alt="Modal UI - Table Selection" />
</div>

<div class="blog-image">
  <img src="images/modal2.png" 
       alt="Modal UI - Table Data Loaded" />
</div>

<div class="blog-image">
  <img src="images/modal3.png" 
       alt="Modal UI - Multiple Records View" />
</div>

<div class="blog-image">
  <img src="images/modal4.png" 
       alt="Modal UI - Final Display" />
</div>

© 2026 Rohan Aditya`
    },
    {
        id: "1003",
        title: "Use Script Include in Condition Filter or Reports",
        category: "Tutorial",
        excerpt: "Break past Condition Builder limitations by using a Script Include to dynamically filter records in lists and reports.",
        tags: ["Condition Builder","Reports","Sandbox enabled"],
        date: "2025-07-17",
        views: 922,
        created: "2025-07-17T09:15:00Z",
        content: `

**Author: Rohan Aditya**

## Key Points Covered

- Using scripting to enhance report filters  
- Bypassing limitations of Condition Builder  
- Dynamically filtering records using Script Include  

---

## Steps

Go to Script Includes

Navigation:  
**System Definition > Script Includes**

Click **New**.

---

Configure the Script Include

- Name: **ReportsAJAX**  
- Check: **Sandbox**  
- Ensure the Script Include name and method name match  

---

Paste the Script

This script returns all **Active P1 Incidents**.

\`\`\`javascript
function ReportsAJAX() {
  var incGr = new GlideRecord('incident');

  incGr.addActiveQuery();
  incGr.addQuery('priority', '1');
  incGr.query();

  var incidentArray = [];

  while (incGr.next()) {
    incidentArray.push(incGr.sys_id.toString());
  }

  return incidentArray;
}
\`\`\`

🚨 **Important:**  
If *Sandbox* isn't checked, your script won't work — and you'll start questioning every life choice that led to this moment.

---

## How to Use It in a Filter

When filtering incidents:

\`\`\`
SYS ID → is one of → javascript:ReportsAJAX();
\`\`\`

And boom — the Condition Builder starts behaving like it understands what you want. ✨

---

## How to Use It in a Report

In the **Report Condition**, add:

\`\`\`
SYS ID → is one of → javascript:ReportsAJAX();
\`\`\`

Now your report dynamically pulls only Active P1 incidents.
<div class="blog-image">
<img src="images/b3img1.png" alt="Script Include in Condition Builder" />
</div>

---

## What's Happening Behind the Scenes

- The Script Include runs server-side.
- It returns an array of sys_ids.
- The Condition Builder evaluates the JavaScript.
- The filter dynamically includes matching records.

Clean. Dynamic. Powerful.

---

© 2026 Rohan Aditya`
    },
    {
        id: "1004",
        title: "Automate Creation of Product and Sold Product Records from Excel via Flow and Transform Map",
        category: "Use Case",
        excerpt: "A practical automation approach to creating Product and Sold Product records directly from Excel attachments using Flow Designer and Transform Maps.",
        tags: ["Flow Designer","Transform Map","Import Set"],
        date: "2025-08-08",
        views: 430,
        created: "2025-08-08T10:00:00Z",
        content: `

**Author: Rohan Aditya**


## Key Points Covered

- Triggering Transform Map from Flow Designer  
- Establishing relation between Import Set & Requested Item  
- Automating Product and Sold Product creation  
- Adding clickable links back to RITM  

---

Hi everyone 👋  
I'd like to share a practical use case we implemented in ServiceNow.

---

## Use Case Overview

Create **Product** and **Sold Product** records in ServiceNow by simply submitting a Catalog Item with an Excel file attachment containing product details.

---

## Approach

- Create a Catalog Item  
- Trigger a Flow when the Catalog Item is submitted  
- In the Flow, trigger a Transform Map that processes the uploaded Excel file  
- Use Transform Scripts to create Products and Sold Products  
- Add a comment to the RITM containing clickable links to created records  

---

### Implementation Steps

---

##Catalog Item Configuration

The Catalog Item includes a primary question:

**"Number of products to create"**

Options:
- Single Product  
- Multiple Products  

### If Single Product is selected:

Show questions for:
- Name of Product  
- Product Model Number  
- Model Category  
- Link Accounts? (Yes/No)  

If **Yes**, allow account selection.

<div class="blog-image">
<img src="images/b4img1.png" alt="Catalog Item - Single Product Setup" />
</div>

---

### If Multiple Products is selected:

- Provide Excel template download link  
- Ask user to upload filled Excel file  

<div class="blog-image">
<img src="images/b4img2.png" alt="Catalog Item - Multiple Product Setup" />
</div>

---

##Flow Designer Configuration

Create a Flow triggered on Service Catalog submission.

<div class="blog-image">
<img src="images/b4img3.png" alt="Flow Designer Trigger Setup" />
</div>

### Flow Steps:

- Look Up Attachment  
- Copy Attachment  
- Custom Action → Get Import Set  
<div class="blog-image">
<img src="images/b4img4.png" alt="Custom Action - Get Import Set" />
</div>
<div class="blog-image">
<img src="images/b4img5.png" alt="Custom Action - Get Import Set" />
</div>
<div class="blog-image">
<img src="images/b4img6.png" alt="Custom Action - Get Import Set" />
</div>
<div class="blog-image">
<img src="images/b4img7.png" alt="Custom Action - Get Import Set" />
</div>  
- Look Up Data Source  
<div class="blog-image">
<img src="images/b4img8.png" alt="Look Up Data Source" />
</div>
- Look Up Import Set Records  
<div class="blog-image">
<img src="images/b4img9.png" alt="Look Up Import Set Records" />
</div>  
- Trigger Transform Map
<div class="blog-image">
<img src="images/b4img10.png" alt="Trigger Transform Map" />
</div>  
<div class="blog-image">
<img src="images/b4img11.png" alt="Trigger Transform Map" />
</div> 
<div class="blog-image">
<img src="images/b4img12.png" alt="Trigger Transform Map" />
</div> 
- Delete Copied Attachment  
- Update Requested Item  
- Add Work Notes with clickable links  
- Activate Flow  

---

### Custom Script Include

\`\`\`javascript
var KapCreateProductUtils = Class.create();
KapCreateProductUtils.prototype = {
    initialize: function() {},

    getImportSetSysId: function(ritmSysId) {
        var dataSourceSysId = gs.getProperty('kap.create.product.data.source.sys.id');

        var grDataSource = new GlideRecord('sys_data_source');
        if (grDataSource.get(dataSourceSysId)) {
            var loader = new GlideImportSetLoader();
            var importSetRec = loader.getImportSetGr(grDataSource);
            loader.loadImportSetTable(importSetRec, grDataSource);

            importSetRec.state = "loaded";
            importSetRec.update();

            var importTableName = importSetRec.getValue("table_name");

            if (!importTableName) {
                gs.error("Import Set Table Name is null. Cannot proceed.");
                return;
            }

            var rowGR = new GlideRecord(importTableName);
            rowGR.addQuery("import_set", importSetRec.getUniqueValue());
            rowGR.query();
            while (rowGR.next()) {
                rowGR.u_requested_item = ritmSysId;
                rowGR.update();
            }

            return importSetRec.getUniqueValue();
        }

        return null;
    },

    triggerTransformMap: function(importSetRecSysID) {
        var transformSysId = gs.getProperty('kap.create.product.transform.map.sys.id');

        var transformWorker = new GlideImportSetTransformerWorker(importSetRecSysID, transformSysId);
        transformWorker.setBackground(true);
        transformWorker.start();
    },
    type: 'KapCreateProductUtils'
};
         
\`\`\`

---

### Transform Maps

- Create Import Set Table 
<div class="blog-image">
<img src="images/b4img13.png" alt="Trigger Transform Map" />
</div> 
- Create Transform Map
<div class="blog-image">
<img src="images/b4img14.png" alt="Create Transform Map" />
</div> 
- Configure Field Mappings 
<div class="blog-image">
<img src="images/b4img15.png" alt="Configure Field Mappings" />
</div> 
- Populate RITM Number in Product Comments 
<div class="blog-image">
<img src="images/b4img16.png" alt="Populate RITM Number in Product Comments" />
</div>  

---

## onAfter Transform Script  
(Create Sold Product after Product creation)

\`\`\`javascript

(function runTransformScript(source, map, log, target) {


    var productSysId = target.sys_id.toString();
    var productName = source.u_name_of_the__demo_product_1;


    if (!productSysId || !productName) {
        return;
    }


    // If accounts are specified
    if (source.u_which_accoun_d_to_be_linked && source.u_which_accoun_d_to_be_linked.trim() !== '') {


        var accountNames = source.u_which_accoun_d_to_be_linked.split(/s*,s*/);
        var validAccounts = [];
        for (var i = 0; i < accountNames.length; i++) {
            if (isValidAccount(accountNames[i])) {
                validAccounts.push(accountNames[i]);
            }
        }
        var accountGr = new GlideRecord('customer_account');
        accountGr.addQuery('name', 'IN', validAccounts);
        accountGr.query();
        while (accountGr.next()) {
            createSoldProduct(productSysId, productName, accountGr.sys_id.toString(), accountGr.name.toString());
        }
        if (accountNames.length != validAccounts.length) { // Use generic account var
            genericAccountSysId = gs.getProperty('kap.sold.product.generic.account.sys.id');
            if (genericAccountSysId) {
                var genericAccountGr = new GlideRecord('customer_account');
                if (genericAccountGr.get(genericAccountSysId)) {
                    createSoldProduct(productSysId, productName, genericAccountSysId, genericAccountGr.name.toString());
                }
            }
        }
    } else {
        // Use generic account 
        var genericAccountId = gs.getProperty('kap.sold.product.generic.account.sys.id');
        if (genericAccountId) {
            var
                genericAccGr = new GlideRecord('customer_account');
            if (genericAccGr.get(genericAccountId)) {
                createSoldProduct(productSysId, productName, genericAccountId, genericAccGr.name.toString());
            }
        }
    }
    //Reusable function to insert a Sold Product
    function createSoldProduct(productId, productName, accountId,
        accountName) {
        var soldProduct = new GlideRecord('sn_install_base_sold_product');
        soldProduct.initialize();
        soldProduct.product = productId;
        soldProduct.account = accountId;
        soldProduct.name = productName + ' - ' +
            accountName;
        soldProduct.insert();
    }

    function isValidAccount(accountName) {
        var accountGr = new
        GlideRecord('customer_account');
        accountGr.addQuery('name', accountName);
        accountGr.query();
        if (accountGr.hasNext()) {
            return true;
        }
        return false;
    }
})(source, map, log, target);
\`\`\`

---

## onComplete Transform Script  
(Add clickable links to RITM)

\`\`\`javascript
(function runTransformScript(source, map, log, target /*undefined onStart*/ ) {

    var rowGr = new GlideRecord(source.getTableName());
    rowGr.addQuery('import_set', source.import_set);
    rowGr.query();

    if (!rowGr.next() || !rowGr.u_requested_item) {
        return;
    }

    var ritmRef = rowGr.u_requested_item;

    // Get Products
    var productGr = new GlideRecord(target.getTableName());
    productGr.addQuery('sys_created_by', 'system');
    productGr.addQuery('comments', 'CONTAINS', ritmRef.number);
    productGr.query();

    var productSysIds = [];

    while (productGr.next()) {
        productSysIds.push(productGr.getValue('sys_id'));
    }

    // Get Sold Products by checking product.comments CONTAINS RITM number
    var soldSysIds = [];
    var soldGr = new GlideRecord('sn_install_base_sold_product');
    soldGr.addQuery('sys_created_by', 'system');
    soldGr.addEncodedQuery('productISNOTEMPTY');
    soldGr.addEncodedQuery('product.sys_idIN' + productSysIds);
    soldGr.query();
    while (soldGr.next()) {
        soldSysIds.push(soldGr.getValue('sys_id'));
    }

    if (productSysIds.length === 0 && soldSysIds.length === 0) {
        return;
    }

    var baseUrl = gs.getProperty('glide.servlet.uri');
    var commentText = '';

    if (productSysIds.length > 0) {
        var productListUrl = baseUrl + target.getTableName() + '_list.do?sysparm_query=sys_idIN' +
            productSysIds.join(',');
        commentText += 'Click <a href="' + productListUrl + '" target="_blank">here</a> to view the
        created Products.
 ';
    }

    if (soldSysIds.length > 0) {
        var soldListUrl = baseUrl + 'sn_install_base_sold_product_list.do?sysparm_query=sys_idIN' +
            soldSysIds.join(',');
        commentText += 'Click <a href="' + soldListUrl + '" target="_blank">here</a> to view the created
        Sold Products.
        ';
    }

    var ritmGR = new GlideRecord('sc_req_item');
    if (ritmGR.get(ritmRef)) {
        ritmGR.comments = commentText;
        ritmGR.update();
    }

})(source, map, log, target);
\`\`\`

---

### Output
<div class="blog-image">
<img src="images/b4img17.png" alt="Output" />
</div>

### Created Products

<div class="blog-image">
<img src="images/b4img18.png" alt="Created Products" />
</div> 

### Created Sold Products

<div class="blog-image">
<img src="images/b4img19.png" alt="Created Sold Products" />
</div> 
---

Clean. Automated. Scalable.  
Upload Excel → Submit Catalog → Products & Sold Products Created Automatically.

---

© 2026 Rohan Aditya`
    },
    {
        id: "1005",
        title: "SOW to CSM/FSM Workspace Migration",
        category: "Tutorial",
        excerpt: "Complete configuration guide for updating UI Actions and Workspace components during SOW to CSM/FSM Configurable Workspace migration.",
        tags: ["Workspace Migration","SOW to CSM","UI Builder"],
        date: "2025-09-07",
        views: 200,
        created: "2025-09-07T10:00:00Z",
        content: `

**Author: Rohan Aditya**

## Key Points Covered

- Conflict Calendar on Change  
- Risk Assessment on Change  
- Completed Risk Assessment on Change  
- Check Conflicts on Change  
- Create Request on Incident  

---

When migrating from **Service Operations Workspace (SOW)** to **CSM/FSM Configurable Workspace**, several UI Actions require modification.

If these steps are skipped, buttons may not appear, redirect incorrectly, or fall back to Classic UI.

This guide covers all required configurations.

---

### Conflict Calendar on Change

Open UI Action  
\`\`\`javascript  
sys_id: a8b7eac20b1332005775aabcb4673ae2  
\`\`\`

### Required Configuration

- ✔ Enable **Workspace Form Button** or **Workspace Form Menu**
- ✔ Check **Format for Configurable Workspace**

---

### Workspace Client Script

\`\`\`javascript
function onClick(g_form) {
    var sys_id = g_form.getUniqueValue();
    var url = top.location.href;

    var routeGr = new GlideAjax('KAPChangeUtils');
    routeGr.addParam('sysparm_name','getBaseURL');
    routeGr.getXMLAnswer(function(response){
        var route = url.split(response);
        var newUrl = route[1] + '/sub/change-conflict-calendar/' + sys_id;
        open(newUrl, '_self');
    });
}
\`\`\`

---

### Script Include (Required)

Create Script Include:

- Name: **KAPChangeUtils**
- Application: Global
- Accessible from: All scopes
- Client Callable: ✔ True
- Active: ✔ True
- Mobile Callable: False
- Sandbox: False

\`\`\`javascript
var KAPChangeUtils = Class.create();
KAPChangeUtils.prototype = Object.extendsObject(AbstractAjaxProcessor, {
  getBaseURL: function(){
    return gs.getProperty('glide.servlet.uri').toString();
  },
  type: 'KAPChangeUtils'
});
\`\`\`

---

### Create Page in UI Builder

1. Open **UI Builder**
2. Select **CSM/FSM Configurable Workspace**
3. Click ➕ beside *Pages and Variants*
<div class="blog-image">
<img src="images/b5img1.png" alt="Weather Widget Output in Service Portal" />
</div>
4. Select **Create a new page**
<div class="blog-image">
<img src="images/b5img2.png" alt="Weather Widget Output in Service Portal" />
</div>
5. Choose **Create from scratch instead**
<div class="blog-image">
<img src="images/b5img3.png" alt="Weather Widget Output in Service Portal" />
</div>
6. Name it: **Change Conflict Calendar**
<div class="blog-image">
<img src="images/b5img4.png" alt="Weather Widget Output in Service Portal" />
</div>  
7. URL Path must be:  
   \`change-conflict-calendar\`  ⚠ (Must match client script)

### Required Parameter

Add parameter:
- Name: **SysId**

Select **Build responsive**

---

### Macroponent Configuration

1. Open the newly created page
<div class="blog-image">
<img src="images/b5img5.png" alt="Weather Widget Output in Service Portal" />
</div>
2. Click **Settings**
<div class="blog-image">
<img src="images/b5img6.png" alt="Weather Widget Output in Service Portal" />
</div>
3. Under Actions → Open records → Select **Variant record**
<div class="blog-image">
<img src="images/b5img7.png" alt="Weather Widget Output in Service Portal" />
</div>
4. Clear:
   - Macroponent configuration
   - Event mapping fields
5. Set **App Configuration** to your CSM/FSM Workspace, Now open Page Definition.
<div class="blog-image">
<img src="images/b5img8.png" alt="Weather Widget Output in Service Portal" />
</div>
6. Copy the values from the fields (Layout Model, Composition, Data, Internal Event Mapping, Properties, Dispatched Events, and State) in the OOB record, paste them into your new UX Macroponent Definition record, and then save the record..

Now we have Conflict Calendar form button in CSM/ FSM Configurable workspace. After clicking on Conflict Calendar we get,
<div class="blog-image">
<img src="images/b5img9.png" alt="Weather Widget Output in Service Portal" />
</div>

---

### Copy OOB Macroponent Definition

Using SN Utils:

Open OOB record:
\`\`\`javascript
sys_id: 4b5a6af60b0d1110c85e8a8db777b270  
\`\`\`
Title: *Change Conflict Calendar default*

Copy these fields into your new page:

- Layout Model  
- Composition  
- Data  
- Internal Event Mapping  
- Properties  
- Dispatched Events  
- State  

Save.

Now Conflict Calendar works properly in CSM/FSM Workspace.

---

### Risk Assessment on Change

Open UI Action
\`\`\`javascript  
sys_id: 8d300156d7033200532c24837e6103e8  
\`\`\`

### Enable

- Workspace Form Button/Menu
- Format for Configurable Workspace

---

### Workspace Client Script

\`\`\`javascript
function onClick(g_form) {
    invokeAssessment();
}
\`\`\`

This script:

- Handles dirty form validation
- Invokes GlideAjax
- Launches assessment modal
- Handles completed vs new assessment
- Encodes return URL correctly

⚠ Do NOT remove modal logic — Workspace depends on it.

---

### Completed Risk Assessment on Change

Open UI Action
\`\`\`javascript  
sys_id: 5406d544b7612300da26e4f6ee11a9c3  
\`\`\`
Enable Workspace options.

\`\`\`javascript
function onClick(g_form) {
    viewCompleted();
}
\`\`\`

This:

- Validates completed assessments
- Opens assessment in reader mode
- Displays modal using g_modal.showFrame()

---

### Check Conflicts on Change

Open UI Action  
\`\`\`javascript
sys_id: d3668ab84a36232b00bbd765d0e94336  
\`\`\`
Enable:
- Active
- Workspace Form Button/Menu
- Configurable Workspace format

\`\`\`javascript
function onClick(g_form) {

    var fields = [];
    var missingLabels = [];

    if (g_form.hasField("start_date") && !g_form.getValue("start_date")) {
        fields.push("start_date");
        missingLabels.push(g_form.getLabelOf("start_date"));
    }

    if (g_form.hasField("end_date") && !g_form.getValue("end_date")) {
        fields.push("end_date");
        missingLabels.push(g_form.getLabelOf("end_date"));
    }

    if (g_form.hasField("cmdb_ci") && !g_form.getValue("cmdb_ci")) {
        fields.push("cmdb_ci");
        missingLabels.push(g_form.getLabelOf("cmdb_ci"));
    }

    if (missingLabels.length > 0) {
        var msg = (missingLabels.length > 1) ?
            "To check conflicts, the following fields need values: " + missingLabels.join(", ") :
            "To check conflicts, the following field needs a value: " + missingLabels[0];

        g_form.addErrorMessage(msg);

        fields.forEach(function(field) {
            g_form.showFieldMsg(field, "Required for conflict check", "error", false);
        });

        return;
    }

    g_form.clearMessages();
    g_form.submit("check_conflicts");
}
\`\`\`

Ensures mandatory fields are validated before submission.

---

### Create Request on Incident

Open Action Assignment  
\`\`\`javascript
sys_id: b7980ba483b76e10ccf85d70deaad32e  
\`\`\`

⚠ Instead of new UI Action:

1. Open Action Assignment record
2. Insert and Stay
3. Clear View field
4. Enable ✔ **Enable for all Configurable Experiences**
5. Save

This ensures button appears in Workspace.

---

### Final Notes

During SOW → CSM/FSM migration:

- UI Actions must be Workspace-enabled
- Client scripts must be updated
- Pages may need recreation in UI Builder
- OOB Macroponent data must be copied
- Action Assignments must be enabled

Migration is not just enabling Workspace —  
it's reconfiguring it properly.

---

© 2026 Rohan Aditya`
    },
    {
        id: "1006",
        title: "Autopopulate Fields in Mobile Input Form",
        category: "Tutorial",
        excerpt: "Learn how to dynamically prefill fields in ServiceNow Agent Mobile using Mobile Callable Script Includes and scripted variables.",
        tags: ["Agent Mobile","Script Include","Automation"],
        date: "2025-10-05",
        views: 625,
        created: "2025-10-05T10:00:00Z",
        content: `

**Author: Rohan Aditya**

## Key Points Covered

- Why your Script Include ignores you in Mobile  
- Understanding Mobile Callable Script Includes  
- Autopopulating fields dynamically in Mobile Input Forms  

---

### Why It Refuses to Work and How to Convince It

Your Script Include isn't working in the mobile input form?

You double-checked the code.  
Cleared cache.  
Maybe even whispered a prayer.

Still nothing. Classic developer déjà vu.

Usually, it's one of these two sneaky culprits:

**Mobile Callable is unchecked**  
If the *Mobile Callable* checkbox isn't enabled, the Agent Mobile app completely ignores your Script Include — like that one teammate who reads messages but never replies.

**Returning only sys_id**  
Mobile doesn't want just the sys_id like desktop UI does.  
It expects a JSON object with both:

- Value  
- DisplayValue  

Return only one, and your field stays blank.

Fix these two things — and your form finally comes to life.

No rituals required.

---

### Use Case: Populating Assignment Group Automatically

Imagine a mobile form where users create an **Incident** or **Case**, and you want the **Assignment Group** to automatically populate with a default value — for example, *IT Service Desk*.

Instead of selecting it manually every time:

- The form loads  
- Script runs  
- Field auto-fills  

Faster. Cleaner. Consistent.

---

### Implementation Steps

## Step 1: Create Script Include

Navigation:  
System Definition > Script Includes  

Create a new Script Include:

- Mark as **Mobile Callable**
- Return both **Value** and **DisplayValue**

### Example Script Include

\`\`\`javascript
var MobileUtils = Class.create();
MobileUtils.prototype = {

    populateDefaultAssignmentGroup: function() {

        var gr = new GlideRecord('sys_user_group');
        gr.addQuery('name', 'IT Service Desk');
        gr.query();

        if (gr.next()) {
            return {
                value: gr.getUniqueValue(),
                displayValue: gr.getDisplayValue('name')
            };
        }

        return {};

    },

    type: 'MobileUtils'
};
\`\`\`

---

## Step 2: Create Assignment Group Variable

In your **Mobile Input Form**:

- Create a new variable  
- Type: **Scripted**

<div class="blog-image">
<img src="images/b6img1.png" alt="Create Assignment Group Variable in Mobile App" />
</div>

---

## Step 3: Configure Variable Attribute (Script)

Open the variable's **Attributes**:

- Value:

\`\`\`
MobileUtils.populateDefaultAssignmentGroup();
\`\`\`

<div class="blog-image">
<img src="images/b6img2.png" alt="Set Script Attribute in ServiceNow" />
</div>

---

## Step 4: Configure Autofill Variable

In your Assignment Group input field:

- Set **Autofill Variable**  
- Select the scripted variable created earlier  

<div class="blog-image">
<img src="images/b6img3.png" alt="Assignment Group Autofilled in Mobile Form" />
</div>

---

### Final Result

Now when the form opens in **ServiceNow Agent Mobile**:

- Assignment Group is already populated  
- Users don't need to select manually  
- Data consistency improves  

Simple tweak.  
Big usability win.

---

© 2026 Rohan Aditya`
    },
    {
        id: "1007",
        title: "Fetching Weather Data in ServiceNow Using REST APIs",
        category: "Use Case",
        excerpt: "Learn how to call a Weather API in ServiceNow using RESTMessageV2 and build a dynamic Weather Forecast Widget in Service Portal.",
        tags: ["REST API","Portal","Integration"],
        date: "2025-11-07",
        views: 300,
        created: "2025-11-07T10:00:00Z",
        content: `

**Author: Rohan Aditya**


## Key Points Covered

- Calling Weather API  
- Building a Weather Widget  
- Using Instance Options  
- Rendering Weather UI in Portal  

---

Let's be honest — Weather Widgets look cool.  
And building one in ServiceNow? Even cooler 😎  

In this tutorial, we consume the WeatherAPI.com service using \`sn_ws.RESTMessageV2()\` and render a clean UI in a Service Portal Widget.

---

### Quick Navigation

- API Explanation  
- Server Script  
- Client Script  
- Instance Options Schema  
- Widget HTML  
- Download XML  

---

### Calling Weather API in ServiceNow

We call the external API using RESTMessageV2, fetch today's weather, calculate a 3-day forecast, and pass structured data to the widget.

---

## Server Script

\`\`\`javascript
(function () {

    try {
        var city = (options.city || "Hyderabad").replace(/ /g, "%20");
        var startDate = normalizeDate(options.start_date);

        var apiKey = gs.getProperty('weather.api.key');
        var url = "https://api.weatherapi.com/v1/forecast.json?key= " + apiKey +
                  "&q=" + city + "&days=3&aqi=no&alerts=no";

        var r = new sn_ws.RESTMessageV2();
        r.setEndpoint(url);
        r.setHttpMethod("GET");

        var result = JSON.parse(r.execute().getBody());

        var apiToday = result.forecast.forecastday[0].date;

        var displayToday = startDate || apiToday;
        var disp1 = computeNextDate(displayToday, 1);
        var disp2 = computeNextDate(displayToday, 2);

        data.weather = {
            city: result.location.name + ", " + result.location.country,
            temp: result.current.temp_c,
            icon_url: "https:" + result.current.condition.icon,
            date: formatPrettyDate(displayToday)
        };

        data.forecast = [
            {
                date: formatPrettyDate(disp1),
                avg_temp: result.forecast.forecastday[1].day.avgtemp_c,
                icon_url: "https:" + result.forecast.forecastday[1].day.condition.icon
            },
            {
                date: formatPrettyDate(disp2),
                avg_temp: result.forecast.forecastday[2].day.avgtemp_c,
                icon_url: "https:" + result.forecast.forecastday[2].day.condition.icon
            }
        ];

    } catch (ex) {
        data.error = ex.message;
    }

    function normalizeDate(inputDate) {
        if (!inputDate) return "";
        var gdt = new GlideDateTime();
        gdt.setDisplayValue(inputDate);
        return gdt.getLocalDate().toString();
    }

    function computeNextDate(dateStr, addDays) {
        var gdt = new GlideDateTime(dateStr + " 00:00:00");
        gdt.addDaysLocalTime(addDays);
        return gdt.getLocalDate().toString();
    }

    function formatPrettyDate(dateStr) {
        var p = dateStr.split("-");
        var monthIndex = parseInt(p[1], 10) - 1;
        var day = parseInt(p[2], 10);
        var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        return months[monthIndex] + " " + day;
    }

})();
\`\`\`

---

## Client Controller

The client controller passes configuration and renders the response.

\`\`\`javascript
api.controller = function($scope) {
  var c = this;
};
\`\`\`

---

## Instance Options Schema

This schema allows configuring default city and start date directly from widget instance settings.

\`\`\`json
[
  {
    "name":"city",
    "section":"other",
    "label":"Default City",
    "type":"string"
  },
  {
    "hint":"DD-MM-YYYY",
    "name":"start_date",
    "section":"other",
    "label":"Start Date",
    "type":"string"
  }
]
\`\`\`

---

## Widget HTML

\`\`\`html
<div class="weather-widget">
  <h3>{{data.weather.city}}</h3>

  <div class="forecast-card">
    <img ng-src="{{data.weather.icon_url}}">
    <div>{{data.weather.temp}}°C</div>
    <div>{{data.weather.date}}</div>
  </div>

  <div class="all-weather">
    <div class="forecast-card" ng-repeat="day in data.forecast">
      <img ng-src="{{day.icon_url}}">
      <div>{{day.avg_temp}}°C</div>
      <div>{{day.date}}</div>
    </div>
  </div>
</div>
\`\`\`

---

## Download XML

The complete widget logic is documented above (Server Script, Client Controller, Instance Options, HTML).

You can export the full Widget XML file from ServiceNow for reuse.
<div class="download-container">
    <a href="https://raw.githubusercontent.com/aytid/servicenow/main/Weather-API-Widget.xml " 
       download="Weather-API-Widget.xml"
       class="download-btn">
        <svg class="download-icon" xmlns="http://www.w3.org/2000/svg " width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        <span class="download-text">Download Widget XML</span>
    </a>
    <span class="download-meta">Weather-API-Widget.xml • 2.4 KB</span>
</div>
---

### Final Output

This is how the Weather Widget appears in Service Portal:

<div class="blog-image">
<img src="images/b7img1.png" alt="Weather Widget Output in Service Portal" />
</div>

Clean API integration.  
Dynamic configuration.  
Reusable Widget architecture.

---

© 2026 Rohan Aditya`
    },
    {
        id: "1008",
        title: "ServiceNow Portal Video Widget",
        category: "Tutorial",
        excerpt: "Build a modern, interactive background video banner widget for ServiceNow Service Portal with overlay content and flexible instance options.",
        tags: ["Portal","Video Widget","UI/UX"],
        date: "2025-12-24",
        views: 250,
        created: "2025-12-24T10:00:00Z",
        content: `

**Author: Rohan Aditya**

## Overview

Modern portals feel alive. Static banners are outdated — but a clean background video? That changes everything.

In this tutorial, we build a **responsive background video widget** for ServiceNow Service Portal.  
The widget supports overlay content like search bars, headings, and dynamic widgets — all configurable via instance options.

---

### Widget Structure

This widget contains:

- Background video container  
- Overlay layer (dark gradient for readability)  
- Centered content section  
- Optional embedded search widget  

---

## Instance Options Schema

Allows dynamic configuration without modifying code.

\`\`\`json
[
  {
    "name": "video_url",
    "section": "other",
    "label": "Background Video URL",
    "type": "string"
  },
  {
    "name": "heading_text",
    "section": "other",
    "label": "Banner Heading",
    "type": "string"
  },
  {
    "name": "sub_text",
    "section": "other",
    "label": "Sub Heading",
    "type": "string"
  }
]
\`\`\`

---

### Server Script

\`\`\`javascript
(function() {

    data.video_url = options.video_url || "";
    data.heading_text = options.heading_text || "Welcome to Service Portal";
    data.sub_text = options.sub_text || "Search anything you need";

})();
\`\`\`

---

### Widget HTML

\`\`\`html
<div class="video-banner">

  <video autoplay muted loop playsinline class="background-video">
    <source ng-src="{{data.video_url}}" type="video/mp4">
  </video>

  <div class="overlay"></div>

  <div class="content">
    <h1>{{data.heading_text}}</h1>
    <p>{{data.sub_text}}</p>

    <!-- Example: Embedded Search Widget -->
    <sp-widget widget="widget-search"></sp-widget>

  </div>

</div>
\`\`\`

---

### CSS Styling

\`\`\`css
.video-banner {
  position: relative;
  height: 80vh;
  overflow: hidden;
}

.background-video {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.overlay {
  position: absolute;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.45);
}

.content {
  position: relative;
  z-index: 2;
  color: #ffffff;
  text-align: center;
  top: 50%;
  transform: translateY(-50%);
}

.content h1 {
  font-size: 42px;
  font-weight: 600;
}

.content p {
  font-size: 18px;
  margin-top: 10px;
}
\`\`\`

---

### Final Output

This is how the background video banner appears in Service Portal:

<div class="blog-image">
<img src="images/video-widget-output.png" alt="ServiceNow Portal Video Widget Output" />
</div>

---

© 2026 Rohan Aditya`
    },
    {
        id: "1009",
        title: "Convert Data from CSV File to JSON",
        category: "Use Case",
        excerpt: "Automate CSV attachment processing in ServiceNow using Flow Designer and convert Import Set data into a structured JSON object.",
        tags: ["Flow Designer","Import Set","CSV Processing","JSON Conversion"],
        date: "2026-01-08",
        views: 280,
        created: "2026-01-08T10:00:00Z",
        content: `

**Author: Rohan Aditya**

## Use Case Overview

An internal user submits a Catalog Item with a CSV file attached. Once the request is submitted,
the system processes the attachment, reads the data from the CSV file, and converts the CSV data into a structured JSON object.
This JSON object can then be used for further processing such as creating or updating records in the system

---

## High-Level Flow Design

1. Catalog Item submitted with CSV attachment  
2. Attachment copied to a Data Source  
3. Custom Action runs Import Set  
4. Staged data converted to JSON  
5. Attachment deleted from Data Source  

---

## Custom Action – Inputs & Outputs

<div class="blog-image">
<img src="images/b9img1.png" alt="Catalog Item - Single Product Setup" />
</div>


## Inputs

- **RITM Sys ID** – Reference to Requested Item  

<div class="blog-image">
<img src="images/b9img2.png" alt="Catalog Item - Single Product Setup" />
</div>


---

## Script Step

\`\`\`javascript

(function execute(inputs, outputs) {

    var ritmSysId = inputs.ritmSysId;
    var jsonResultList = [];

    var dataSourceSysId = gs.getProperty('kap.read.csv.data.source.sys.id');

    var att = new GlideSysAttachment();
    var attachment = att.getAttachments('sys_data_source', dataSourceSysId);

    if (!attachment || !attachment.hasNext()) {
        outputs.json_data = JSON.stringify({ "directAppsUserList": [] });
        return;
    }

    var grDataSource = new GlideRecord('sys_data_source');
    if (grDataSource.get(dataSourceSysId)) {

        var loader = new GlideImportSetLoader();
        var importSetRec = loader.getImportSetGr(grDataSource);

        loader.loadImportSetTable(importSetRec, grDataSource);
        importSetRec.state = "loaded";
        importSetRec.update();

        var importTableName = importSetRec.getValue("table_name");

        var rowGR = new GlideRecord(importTableName);
        rowGR.addQuery("sys_import_set", importSetRec.getUniqueValue());
        rowGR.query();

        while (rowGR.next()) {

            rowGR.u_ritm = ritmSysId;
            rowGR.update();

            jsonResultList.push({
                "directAppsUserEmail": rowGR.getValue('u_email'),
                "directAppsUserRetailerName": rowGR.getValue('u_retailer_name')
                    .replaceAll(' ', '')
                    .toLowerCase(),
                "directAppsUserSupplierNumber": rowGR.getValue('u_supplier_number')
            });
        }
    }

    outputs.json_data = JSON.stringify({
        "directAppsUserList": jsonResultList
    });

})(inputs, outputs);
\`\`\`

---

## Script Step Output Variable

- **JSON Data** – Final converted JSON object  
<div class="blog-image">
<img src="images/b9img3.png" alt="Catalog Item - Single Product Setup" />
</div>

---

## Sample JSON Output

\`\`\`json
{
  "directAppsUserList": [
    {
      "directAppsUserEmail": "user@example.com",
      "directAppsUserRetailerName": "retailername",
      "directAppsUserSupplierNumber": "SUP123"
    }
  ]
}
\`\`\`

---

This approach eliminates manual CSV parsing and provides a structured JSON output ready for integrations or API calls.

Clean. Automated. Integration-ready.

---

© 2026 Rohan Aditya`
    },
    {
        id: "1010",
        title: "Automation in Reviewing Update Sets",
        category: "Tutorial",
        excerpt: "Build a UI Action and dynamic review modal to automatically detect DELETE and Cross-Scoped records before promoting update sets.",
        tags: ["Update Sets","Automation","UI Page"],
        date: "2026-02-24",
        views: 240,
        created: "2026-02-24T10:00:00Z",
        content: `

**Author: Rohan Aditya**

### Why Refine Update Sets?

Large update sets often contain:

- DELETE records  
- Cross-scoped updates  

Promoting them blindly can cause unexpected issues in higher environments.

Refining update sets before deployment ensures:

- Cleaner migrations  
- Reduced production risk  
- Better governance  

---
Instead of manually checking records like a digital archaeologist… we automate it.

### UI Action

Add a UI Action on **sys_update_set** table:

\`\`\`javascript
function openReviewModal() {
    var gm = new GlideModal('review_update_set');
    gm.setTitle('Checking Update Set');
    gm.setPreference('current_update_set', g_form.getUniqueValue());
    gm.setSize('large');
    gm.render();
}
\`\`\`

This opens a dynamic review modal.

---

### UI Page

The UI Page:

- Receives update set sys_id  
- Loads child update sets  
- Displays Scope  
- Renders DELETE & CROSS SCOPED tabs  
- Calls GlideAjax dynamically  

\`\`\`xml
<?xml version="1.0" encoding="utf-8" ?>
<j:jelly trim="false" xmlns:j="jelly:core" xmlns:g="glide">

    <g:evaluate>
        var currentUpdateSet = RP.getWindowProperties().get('current_update_set');
        var usName = "";
        var usScope = "";
        var childSets = [];

        var us = new GlideRecord('sys_update_set');
        if (us.get(currentUpdateSet)) {
            usName = us.getValue('name');
            usScope = us.application.getDisplayValue();
        }

        var child = new GlideRecord('sys_update_set');
        child.addQuery('parent', currentUpdateSet);
        child.orderBy('name');
        child.query();
        while (child.next()) {
            childSets.push({
                sys_id: child.getUniqueValue(),
                name: child.getValue('name'),
                created: child.getDisplayValue('sys_created_on')
            });
        }
    </g:evaluate>

    <g:ui_form>
        <!-- UI with dropdown, include child checkbox,
             and tabbed result section for deletes & cross scoped -->
    </g:ui_form>

</j:jelly>
\`\`\`

The UI dynamically builds:

- Update set selector  
- Include Child checkbox  
- Scope display  
- Tab navigation  
- Result tables  

---

### Script Include

Create Script Include:

- Name: **reviewUpdateSetAJAX**
- Client Callable: ✔ True

\`\`\`javascript
var reviewUpdateSetAJAX = Class.create();
reviewUpdateSetAJAX.prototype = Object.extendsObject(AbstractAjaxProcessor, {

    getData: function() {

        var usId = this.getParameter('update_set');
        var includeChildren = this.getParameter('include_children') == "true";

        var result = {
            deletes: [],
            cross: []
        };

        var updateSetIds = [usId];

        if (includeChildren) {
            var child = new GlideRecord('sys_update_set');
            child.addQuery('parent', usId);
            child.query();
            while (child.next()) {
                updateSetIds.push(child.getUniqueValue());
            }
        }

        var usGR = new GlideRecord('sys_update_set');
        if (!usGR.get(usId))
            return JSON.stringify(result);

        var xmlGR = new GlideRecord('sys_update_xml');
        xmlGR.addQuery('update_set', 'IN', updateSetIds.join(','));
        xmlGR.query();

        while (xmlGR.next()) {

            var nameField = xmlGR.name.toString();
            var recordSysId = nameField.slice(-32);
            var tableName = nameField.slice(0, nameField.length - 33);

            var rec = {
                sys_id: recordSysId,
                xml_sys_id: xmlGR.sys_id.toString(),
                type: xmlGR.type.toString(),
                target_name: xmlGR.target_name ? xmlGR.target_name.toString() : xmlGR.name.toString(),
                table: tableName,
                updated_by: xmlGR.sys_updated_by.toString(),
                action: xmlGR.action.toString(),
                scope: xmlGR.application.getDisplayValue(),
                update_set_name: xmlGR.update_set.getDisplayValue()
            };

            var xmlUpdateSetScope = xmlGR.update_set.application.toString();
            var xmlRecordScope = xmlGR.application.toString();

            if (xmlGR.action == "DELETE") {
                result.deletes.push(rec);
            } else if (xmlRecordScope != xmlUpdateSetScope) {
                result.cross.push(rec);
            }
        }

        return JSON.stringify(result);
    },

    type: 'reviewUpdateSetAJAX'
});
\`\`\`

---

### Final Result

Clicking the UI Action opens a modal showing:

<div class="blog-image">
<img src="images/b10img1.png" alt="Weather Widget Output in Service Portal" />
</div>
<div class="blog-image">
<img src="images/b10img2.png" alt="Weather Widget Output in Service Portal" />
</div>
<div class="blog-image">
<img src="images/b10img3.png" alt="Weather Widget Output in Service Portal" />
</div>

- DELETE Records Tab
- CROSS SCOPED Records Tab
- Optional inclusion of child update sets
- Record counts per category

---

© 2026 Rohan Aditya
`
    },
    {
        id: "1011",
        title: "Copying Incident Fields When Creating Change Request",
        category: "Use Case",
        excerpt: "Customize the Create Change process in UI Builder to automatically copy Incident fields into the new Change Request.",
        tags: ["Incident","Change Management","UI Builder","Incident to Change"],
        date: "2026-03-11",
        views: 210,
        created: "2026-03-11T10:00:00Z",
        content: `
**Author: Rohan Aditya**

### Use Case

When creating a Change Request from an Incident, it is often useful to automatically copy relevant field values from the Incident to the Change.

ServiceNow already copies some OOB task fields, but organizations usually need additional fields or custom logic.

Instead of manually populating fields every time… we customize the Create Change page in UI Builder.

---

### Step 1: Duplicate the OOB Create Change Request Page

Navigate to UI Builder, search for "Service operations workspace" and locate the page.

**create-change-request-page**

<div class="blog-image">
<img src="images/b11img1.png" alt="Create Change Request Page" />
</div>

Click on it to open this page in Editor.
On Top middle you can find "Settings" click on it.

<div class="blog-image">
<img src="images/b11img2.png" alt="Create Change Request Page in Editor" />
</div>

Give less order value than OOB page to make sure it loads first and than OOB Page.

<div class="blog-image">
<img src="images/b11img3.png" alt="Create Change Request Page in Editor" />
</div>

---

### Now we have Two Scenarios

1. Copying **Task table fields**
2. Copying **Custom fields**

---

## Copying Task Fields

ServiceNow already copies certain task fields when creating a Change.

Open the new page in Editor and navigate to,

**Client State Parameters → taskFields**

<div class="blog-image">
<img src="images/b11img4.png" alt="Client State Parameters" />
</div>

<div class="blog-image">
<img src="images/b11img5.png" alt="taskFields" />
</div>


Verify the fields in the **Initial Value** property.

Example:

\`\`\`
short_description,description,cmdb_ci,priority,assignment_group
\`\`\`

These fields are automatically copied from **Incident → Change Request**.

To copy additional **task fields**, simply add them to this list.

Example:

\`\`\`
short_description,description,cmdb_ci,priority,assignment_group,impact,urgency
\`\`\`

Now these fields will also be copied automatically.

---

## Copying Custom Fields

There are **two possibilities** when dealing with custom fields.

### Case 1: Custom Field Exists on Task Table

If the custom field:

- Belongs to the **task table**
- Exists on both **Incident and Change Request**

Then simply add it to **taskFields**.

Example:

\`\`\`
short_description,description,u_business_service
\`\`\`

The field will automatically copy.

---

### Case 2: Custom Fields Are Different

If fields are **not shared between tables**, we must modify the client script.

Navigate to:

**Client Scripts → Additional Query data from Task**

<div class="blog-image">
<img src="images/b11img6.png" alt="Additional Query data from Task" />
</div>

This script builds an **encoded query** that populates fields in the Change Request.

---

### Client Script Logic

The script:

1. Fetches the source record (Incident)
2. Builds an encoded query
3. Maps values into the Change form.

### OOB UX Client Script

**api.state.taskFields** contains the list of fields to copy.
With these fields defined, the script iterates through them, checks if they have values in the Incident record, and constructs an encoded query string.
\`\`\`javascript
/**
 * @param {params} params
 * @param {api} params.api
 * @param {any} params.event
 * @param {any} params.imports
 * @param {ApiHelpers} params.helpers
 */
function handler({
    api,
    event,
    helpers,
    imports
}) {
    if (!api.context.props.table || !api.context.props.sysid)
        return;

    const results = api.data[event.elementId].output.data.GlideRecord_Query[api.context.props.table]._results;
    if (results.length < 1)
        return;

    const record = results[0];
    let query = api.state.additionalQuery || '';
    const queryParams = [];
    const matchedGroups = query.match(/(w*)=/ig)
    if (Array.isArray(matchedGroups))
        matchedGroups.map((param) => { queryParams.push(param.replace('=', '')); });

    // params passed in must not be overridden, so remove them
    const taskFields = api.state.taskFields.split(',').filter((field) => { return !queryParams.includes(field); });
    taskFields.map((field) => {
        const value = record[field].value;
        if (!value)
            return;

        if (query !== '')
            query += '^' + field + '=' + value;
        else
            query = field + '=' + value;
    });
    api.setState('additionalQuery', query);
}
\`\`\`

---

### Custom Mapping Example

Sometimes fields must be **mapped differently**.

Example:
**u_incident_field → u_change_field**

Example logic:

\`\`\`javascript
if (record.u_incident_field && record.u_incident_field.value) {
    query += '^u_change_field=' + record.u_incident_field.value;
}

\`\`\`
Then our new UX Client Script would look like this:

\`\`\`javascript
/**
 * @param {params} params
 * @param {api} params.api
 * @param {any} params.event
 * @param {any} params.imports
 * @param {ApiHelpers} params.helpers
 */
function handler({
    api,
    event,
    helpers,
    imports
}) {
    if (!api.context.props.table || !api.context.props.sysid)
        return;

    const results = api.data[event.elementId].output.data.GlideRecord_Query[api.context.props.table]._results;
    if (results.length < 1)
        return;

    const record = results[0];
    let query = api.state.additionalQuery || '';
    const queryParams = [];
    const matchedGroups = query.match(/(w*)=/ig)
    if (Array.isArray(matchedGroups))
        matchedGroups.map((param) => { queryParams.push(param.replace('=', '')); });

    // params passed in must not be overridden, so remove them
    const taskFields = api.state.taskFields.split(',').filter((field) => { return !queryParams.includes(field); });
    taskFields.map((field) => {
        const value = record[field].value;
        if (!value)
            return;

        if (query !== '')
            query += '^' + field + '=' + value;
        else
            query = field + '=' + value;
    });

    if (record.u_incident_field && record.u_incident_field.value) {
        query += '^u_change_field=' + record.u_incident_field.value;
    }
        
    api.setState('additionalQuery', query);
}
\`\`\`

This ensures the correct fields are populated in the Change Request.

---

### Final Result

When clicking **Create Change from Incident**:

- Task fields are copied automatically
- Custom fields can be mapped
- Additional logic can be applied

This allows:

- Faster Change creation
- Consistent data transfer
- Less manual work for Agents

---

© 2026 Rohan Aditya
`
    },
    {
        id: "1012",
        title: "Configure Sign in with Google in ServiceNow (OIDC Multi-SSO)",
        category: "Use Case",
        excerpt: "Enable Google authentication in ServiceNow using OpenID Connect and Multi-Provider SSO.",
        tags: ["SSO","Google OAuth","OIDC","Authentication"],
        date: "2026-04-24",
        views: 120,
        created: "2026-04-24T10:00:00Z",
        content: `
**Author: Rohan Aditya**

### Use Case

Organizations often want users to sign in to ServiceNow using their existing identity providers instead of creating separate ServiceNow credentials.

One common scenario is allowing users to log in using their **Google account**.

Instead of remembering another username and password, users can simply click **Sign in with Google** on the ServiceNow login page.

This setup provides:

- Faster login experience
- Centralized authentication
- Reduced password management
- Improved security

In this article, we configure **Google OAuth authentication in ServiceNow using OpenID Connect and Multi-Provider SSO**.

---

### Phase 1: Google Cloud Console Setup

The first step is configuring Google so it trusts ServiceNow as an application.

Navigate to **Google Cloud Console**.

Create a new project that will be used for ServiceNow authentication.

<div class="blog-image">
<img src="images/b12img1.png" alt="Google Cloud Console Project Creation" />
</div>

---

### Create a Project
<div class="blog-image">
<img src="images/b12img2.png" alt="OAuth Consent Screen Configuration" />
</div>

Inside the Google Cloud Console:

1. Click **Select Project**
2. Click **New Project**
3. Provide a project name

Example:

\`\`\`
ServiceNow Google Sign In
\`\`\`

Once created, select this project.

---

### Configure OAuth Consent Screen

Next we configure the OAuth consent screen.

Navigate to:

**APIs & Services → OAuth Consent Screen**
<div class="blog-image">
<img src="images/b12img3.png" alt="OAuth Consent Screen Configuration" />
</div>
Provide the required details:

- App Name
- User Support Email
- Developer Contact Email

This screen is what users see when Google asks them to authorize the application.
<div class="blog-image">
<img src="images/b12img4.png" alt="OAuth Consent Screen Configuration" />
</div>

---

### Generate OAuth Credentials

Navigate to:

**APIs & Services → Credentials**
Click:

**Create Credentials → OAuth Client ID**
<div class="blog-image">
<img src="images/b12img5.png" alt="OAuth Consent Screen Configuration" />
</div>
Select the application type as:

\`\`\`
Web Application
\`\`\`

This indicates that the client will authenticate through a browser.

---

### Configure Redirect URI

This is the **most important configuration step**.

Add the ServiceNow instance URL in the **Authorized Redirect URIs** section.

<div class="blog-image">
<img src="images/b12img6.png" alt="OAuth Consent Screen Configuration" />
</div>

Example:

\`\`\`
https://dev213354.service-now.com
\`\`\`

If this URL does not match exactly, authentication will fail.

---

### Capture Credentials

Once the OAuth client is created, Google provides:

- **Client ID**
- **Client Secret**

Save these credentials because they will be used in ServiceNow.

<div class="blog-image">
<img src="images/b12img7.png" alt="OAuth Consent Screen Configuration" />
</div

---

### Phase 2: ServiceNow Plugin and Properties

Now we prepare ServiceNow to accept external authentication providers.

---

### Enable Multi-Provider SSO Plugin

Navigate to:

**System Definition → Plugins**

Activate the plugin:

**Multiple Provider Single Sign-On**

Plugin id :
\`\`\`
com.snc.integration.sso.multi.installer
\`\`\`

This plugin enables:

- OpenID Connect authentication
- External login providers
- Multiple SSO options

<div class="blog-image">
<img src="images/b12img8.png" alt="Multi Provider SSO Plugin" />
</div>

---

### Enable Multi-SSO Framework

Next we enable the system property required for multi-provider authentication.

Navigate to:

\`\`\`
sys_properties.list
\`\`\`

Search for:

\`\`\`
glide.authenticate.multisso.enabled
\`\`\`

Set the value to:

\`\`\`
true
\`\`\`

This allows ServiceNow to authenticate users through external identity providers.

<div class="blog-image">
<img src="images/b12img9.png" alt="Multi Provider SSO Plugin" />
</div>

### Phase 3: ServiceNow Identity Provider Configuration

Now we configure Google as an **Identity Provider (IdP)** inside ServiceNow.

Navigate to:

**Multi-Provider SSO → Identity Providers**

<div class="blog-image">
<img src="images/b12img10.png" alt="Create OIDC Identity Provider" />
</div>

Create a new record and select:

**OpenID Connect**

<div class="blog-image">
<img src="images/b12img11.png" alt="OIDC Client Credentials Configuration" />
</div>

Instead of manually entering endpoints, we can import Google's metadata.

Use the **Well-Known Configuration URL**:

\`\`\`
https://accounts.google.com/.well-known/openid-configuration
\`\`\`

---

### Fix Redirect URL Mismatch

Another important configuration is ensuring the redirect URLs match between Google and ServiceNow.

Update the **ServiceNow Homepage (service_url)** in the Identity Provider record to match the redirect URI configured in Google.

Example:

\`\`\`
https://dev213354.service-now.com
\`\`\`

<div class="blog-image">
<img src="images/b12img12.png" alt="Google Login Button on ServiceNow" />
</div>


If these values do not match, Google will return a redirect error.

### Enable Google Login Button

In the Identity Provider record, enable the following option:

\`\`\`
show_as_login_option = true
\`\`\`

This displays the **Google login button** on the ServiceNow login page.


---

### Final Verification

Test authentication in an **Incognito browser window**.

1. Open the ServiceNow login page
2. Click **Sign in with Google**
3. Authenticate with Google
4. Google redirects back to ServiceNow
5. ServiceNow validates the user and logs them in

If everything is configured correctly, users will be able to log in using their Google accounts.

---

### Final Result

<div class="blog-image">
<img src="images/b12img13.png" alt="Google Login Button on ServiceNow" />
</div>

<div class="blog-image">
<img src="images/b12img14.png" alt="Google Login Button on ServiceNow" />
</div>

<div class="blog-image">
<img src="images/b12img15.png" alt="Google Login Button on ServiceNow" />
</div>


After completing this configuration:

- Users can authenticate using **Google OAuth**
- Login becomes faster and more secure
- Password management inside ServiceNow is reduced
- Identity management remains centralized

This setup is commonly used by organizations that rely on **Google Workspace for authentication**.

---

© 2026 Rohan Aditya
`
    },
    {
        id: "1013",
        title: "Disabling Recent Selections on a Single Reference Field",
        category: "Use Case",
        excerpt: "The Recent Selections dropdown is handy on most reference fields, but on a shared or sensitive field it can clutter the UI. Here is how to switch it off for just one field without touching the rest of the instance.",
        tags: ["Reference Fields","Business Rules","Admin"],
        date: "2026-05-09",
        views: 0,
        created: "2026-05-09T10:00:00Z",
        content: `

**Author: Rohan Aditya**

### Key Points Covered
- How the Recent Selection table drives the "recent picks" dropdown  
- Clearing existing recent selection entries for one field  
- Blocking future entries with a scoped Business Rule  

---

ServiceNow reference fields automatically remember the last few values a user picked, surfacing them at the top of the lookup as **Recent Selections**. Convenient most of the time — but not always welcome. On a field like a change number on other tables, showing recent picks isn't useful.

The good news: you don't need to disable the feature globally. You can scope it down to a single table/field pair.

---
<div class="blog-image">
  <img src="images/b13img1.jpg" alt="Quick Links Widget After Hover" />
</div>

## Where the Data Lives

Every time a user selects a value in a reference field, ServiceNow logs it to the **Recent Selection [sys_ui_recent_selection]** table (found under System Definition). That table is what powers the dropdown suggestions — so controlling what gets written there, and cleaning out what's already there, is the whole trick.

---

## Step 1: Clear Out Existing Entries

Navigation:  
**System Definition > Recent Selection**

1. Filter the list where **Table** equals your table name and **Field** equals your field name.
2. Select the matching rows.
3. Delete them.

This immediately stops old values from showing up on the form. It only clears history though — new selections start repopulating the table unless you also block future writes, which is what the Business Rule below does.

---

## Step 2: Block Future Entries with a Business Rule

Create a **before insert/update** Business Rule on the **Recent Selection** table, scoped to your specific table and field, and call \`setAbortAction()\` so the insert never completes for that combination.

\`\`\`javascript
(function executeRule(current, previous) {
    if (current.table == 'your_table_name' && current.field == 'your_field_name') {
        current.setAbortAction(true);
    }
})(current, previous);
\`\`\`

Because the condition is scoped to one table/field pair, every other reference field on the instance keeps its normal Recent Selections behavior — you're only turning it off where you actually need to.

---

## Why This Approach Works Well

- ✔ Non-invasive: no client scripts, no UI policies, no dictionary changes  
- ✔ Reversible: deactivate the Business Rule and the field goes back to normal  
- ✔ Precise: no need to disable a platform-wide feature to fix one field  

This pattern also works as a lightweight control for security-sensitive reference fields, since it prevents any per-user selection history from being generated for that field at all.

---

## Takeaway

If a reference field's Recent Selections list is doing more harm than good, you don't need to touch the global "Show Recent Selections" system property. Clear the existing rows for that table/field pair from the Recent Selection table, then add a scoped before insert/update Business Rule that aborts new writes for that same pair. Two small configuration changes, and the rest of the instance stays untouched.


---

© 2026 Rohan Aditya`
    },
    {
        id: "1014",
        title: "Teams Provider Notifications with Agent-Defined Content",
        category: "Tutorial",
        excerpt: "Customize ServiceNow Teams Provider Notifications to allow agents to send personalized Microsoft Teams updates directly from a Change record.",
        tags: ["Microsoft Teams","Provider Notification","Workspace","Change Management","GlideAjax"],
        date: "2026-08-05",
        views: 185,
        created: "2026-08-05T12:45:00Z",
        content: `

**Author: Rohan Aditya**

### Key Points Covered
- Microsoft Teams Provider Notifications
- Workspace UI Actions
- GlideAjax
- Event-Driven Notifications
- Dynamic Notification Content

By default, ServiceNow Provider Notifications send predefined messages such as:

> **"The state of this Request has changed."**

While this works for many scenarios, it doesn't give support engineers the flexibility to communicate meaningful, real-time updates.

This customization allows agents to compose their own Teams notification directly from the Change record without modifying notification templates or changing the Change state.

---

## The Problem

Standard Provider Notifications rely on static notification templates.

During Change implementations, engineers often need to communicate updates such as:

- Deployment has started.
- Validation is in progress.
- Maintenance is taking longer than expected.
- Rollback has begun.
- Services have been restored.

Creating a separate notification for each situation isn't practical.

---

## The Solution

A custom **Notify TechOps** button was added to the Change Workspace.

Instead of sending a fixed notification, clicking the button opens a popup where the agent can enter the exact message they want to send.

Once submitted, the message is delivered to Microsoft Teams through a custom Provider Notification.

<div class="blog-image">
<img src="images/b14img1.jpg" alt="Notify TechOps UI Action" />
</div>

---

## Workspace UI Action

The custom Workspace UI Action displays a modal dialog using **g_modal.showFields()**.

The popup contains a mandatory textarea where the support engineer can enter the notification message.

After clicking **Send**, the Workspace Client Script sends the entered text to the server using **GlideAjax**.

\`\`\`javascript
function onClick(g_form) {

    g_modal.showFields({
        title: 'Confirmation Required',
        instruction: 'Enter text for notification. This will send an interim update without needing to change the status to Review.',
        fields: [{
            type: 'textarea',
            name: 'notification_text',
            label: 'Notification Text',
            mandatory: true
        }]
    }).then(function(result) {

        if (!result || !result.updatedFields)
            return;

        var notificationText = result.updatedFields[0].value;

        var ga = new GlideAjax('AFCChangeUtils');
        ga.addParam('sysparm_name', 'notifyTechOps');
        ga.addParam('sysparm_sys_id', g_form.getUniqueValue());
        ga.addParam('sysparm_notification_text', notificationText);

        ga.getXMLAnswer(function(answer) {
            if (answer === 'success')
                g_form.reload();
            else
                g_form.addErrorMessage('Failed to send TechOps notification.');
        });

    });

}
\`\`\`

<div class="blog-image">
<img src="images/b14img2.png" alt="Notification Text Popup" />
</div>

---

## Server-side Processing

The Script Include receives the notification text and the Change record Sys ID from the Workspace Client Script.

After validating the Change record, it queues a custom event using **gs.eventQueue()**.

The notification text entered by the agent is passed as **event.parm1**, allowing it to be accessed later by the Provider Notification.

\`\`\`javascript
notifyTechOps: function() {

    var sysId = this.getParameter('sysparm_sys_id');
    var notificationText = this.getParameter('sysparm_notification_text');

    var gr = new GlideRecord('change_request');

    if (!gr.get(sysId))
        return 'error';

    gs.eventQueue(
        'afc.change.techops.notification',
        gr,
        notificationText,
        gs.getProperty('group.sys.id')
    );

    return 'success';

},
\`\`\`

---

## Custom Provider Notification

A custom Provider Notification was created to listen for the event:

> **afc.change.techops.notification**

Unlike standard notifications, this event isn't triggered by a Change state transition. Instead, it is raised manually from the Script Include whenever an agent submits a notification.

This keeps the implementation independent of the Change lifecycle while still using ServiceNow's native Provider Notification framework.


---

## Dynamic Notification Content

The associated VA Notification Content uses a server-side script to build the notification dynamically.

Instead of displaying predefined text, it reads the value stored in **event.parm1**, which contains the message entered by the support engineer.

\`\`\`javascript
(function getNotificationHeadingAndMessage(
    target,
    event,
    recipientTable,
    recipientSysId,
    vaNotificationRuntimeContext
) {

    var message = '**Update:** ' + event.parm1;

    return {
        messageHeading: 'Interim update on Change ' + target.number,
        messageContent: message
    };

})(target, event, recipientTable, recipientSysId, vaNotificationRuntimeContext);
\`\`\`

This allows every Teams notification to contain completely different content while continuing to use the same Provider Notification.

---

## Microsoft Teams Output

Once the event is processed, Microsoft Teams receives a rich notification containing the message entered by the agent.

<div class="blog-image">
<img src="images/b14img3.png" alt="Microsoft Teams Notification" />
</div>

---

## Benefits

- Send personalized Teams notifications
- No hardcoded notification messages
- Uses the standard Provider Notification framework
- No additional notification templates required
- Real-time operational updates
- Improved communication during Change implementations
- Simple and intuitive experience for support engineers

---

## Use Cases

- Planned maintenance updates
- Change implementation progress
- Emergency changes
- Rollback notifications
- Service restoration announcements
- Deployment status updates
- Customer impact communications

---

## Final Result

Instead of receiving a generic notification like:

> **"The state of this Request has changed."**

Teams users receive meaningful updates written directly by the support engineer, providing much clearer communication throughout the implementation process.

This enhancement extends the native Provider Notification framework while giving agents complete control over the content shared with Microsoft Teams.

© 2026 Rohan Aditya`
    },
    {
        id: "1015",
        title: "Customizing Microsoft Teams Collaboration Chat",
        category: "Tutorial",
        excerpt: "Enhance the default Microsoft Teams Collaboration Chat experience by adding direct links to ServiceNow records for both Employee Center and Agent Workspace.",
        tags: ["Microsoft Teams","Collaboration Chat","Script Include","ServiceNow","Employee Center","Agent Workspace"],
        date: "2026-07-05",
        views: 168,
        created: "2026-07-05T15:30:00Z",
        content: `

**Author: Rohan Aditya**

### Key Points Covered
- Microsoft Teams Collaboration Chat customization
- Extending the MSTeamsChatUtilSNC Script Include
- Generating dynamic record links for Agent Workspace and Employee Center

ServiceNow's **Microsoft Teams Collaboration Chat** lets users launch a Teams conversation directly from a ServiceNow record. It brings subject matter experts into a discussion without forcing them out of their primary collaboration workspace.

Out of the box, every new collaboration chat opens with a standard compliance message:

> **"This chat log may be saved to better serve you in the future."**

While compliant, it does not provide direct links to jump straight into the originating ServiceNow record. This article demonstrates how to cleanly extend this functionality to post dynamic record navigation links automatically.

<div class="blog-image">
<img src="images/b15img1.jpg" alt="Out of Box Collaboration Chat" />
</div>

---

## The Solution

Rather than replacing the default compliance message, this customization extends it. Immediately after the standard welcome message is sent, a second message is posted automatically with direct links back to the originating record.

- For **Incident** records, participants receive both **Open in Employee Center** and **Open in Agent Workspace** links.
- For all other supported tables, an **Open in Agent Workspace** link is provided.

This gives every participant one-click access to the record, regardless of which ServiceNow interface they prefer.

<div class="blog-image">
<img src="images/b15img2.jpg" alt="Customized Collaboration Chat" />
</div>

---

## Extending the Script Include

To ensure the solution remains upgrade-safe, the out-of-the-box **MSTeamsChatUtilSNC** Script Include is extended rather than modified directly.

The custom Script Include overrides **runSendCardToChatFlow()** while calling the parent implementation first, preserving native functionality before dispatching the custom message:

\`\`\`javascript
var result = sn_tcm_collab_hook.MSTeamsChatUtilSNC.prototype.runSendCardToChatFlow.call(
    this,
    chatId,
    message,
    tableName,
    sourceSysId
);
\`\`\`

---

## Building Dynamic Record Links

The instance URL is retrieved dynamically from system properties at runtime, ensuring smooth deployment across Dev, Test, and Production environments without hardcoding:

\`\`\`javascript
var instanceUrl = gs.getProperty('glide.servlet.uri');

var sowUrl =
    instanceUrl +
    "now/sow/record/" +
    tableName +
    "/" +
    sourceSysId;
\`\`\`

For Incident records specifically, an Employee Center portal URL is also generated:

\`\`\`javascript
var portalUrl =
    instanceUrl +
    "esc?id=ticket&table=incident&sys_id=" +
    sourceSysId;
\`\`\`

---

## Sending the Custom Message

The message body is formatted as HTML before being passed to Teams:

\`\`\`javascript
var customPayload = {
    body: {
        contentType: "html",
        content: htmlMessage
    }
};
\`\`\`

Rather than creating a new integration, the customization reuses the native Flow Designer action:

\`\`\`javascript
sn_fd.FlowAPI.getRunner()
    .action('sn_tcm_collab_hook.send_message_to_microsoft_teams_chat')
    .inForeground()
    .withInputs(inputs)
    .run();
\`\`\`

---

## Result

After creating the collaboration chat, participants see the standard compliance banner followed immediately by the dynamic navigation links:

> **"This chat log may be saved to better serve you in the future."**

**View this record here:**  
**Open in Employee Portal** or **Open in Agent View**

<div class="blog-image">
<img src="images/b15img2.jpg" alt="Final Microsoft Teams Collaboration Chat" />
</div>

---

## Benefits

- Preserves native compliance workflows
- Delivers one-click navigation directly to records
- Supports both Employee Center and Agent Workspace
- Reuses existing Microsoft Teams connections without extra webhooks
- Upgrade-friendly through object extension

---

## Complete Script Include Implementation

Below is the complete child Script Include \`MSTeamsChatUtil\` overriding the \`runSendCardToChatFlow\` method from \`MSTeamsChatUtilSNC\`:

\`\`\`javascript
var MSTeamsChatUtil = Class.create();
MSTeamsChatUtil.prototype = Object.extendsObject(sn_tcm_collab_hook.MSTeamsChatUtilSNC, {
    initialize: function() {
        sn_tcm_collab_hook.MSTeamsChatUtilSNC.prototype.initialize.call(this);
    },

    runSendCardToChatFlow: function(chatId, message, tableName, sourceSysId) {

        // Send the standard OOB message first
        var result = sn_tcm_collab_hook.MSTeamsChatUtilSNC.prototype.runSendCardToChatFlow.call(
            this,
            chatId,
            message,
            tableName,
            sourceSysId
        );

        // Prevent loops and ensure valid record parameters
        if (message && message.indexOf('now/sow/record') === -1 && tableName && sourceSysId) {

            var instanceUrl = gs.getProperty('glide.servlet.uri');
            var sowUrl = instanceUrl + "now/sow/record/" + tableName + "/" + sourceSysId;

            var htmlMessage = "View this record here:<br><br>";

            // Show Employee Portal link first for Incidents
            if (tableName === 'incident') {
                var portalUrl = instanceUrl + "esc?id=ticket&table=incident&sys_id=" + sourceSysId;

                htmlMessage +=
                    "<a href='" + portalUrl + "'><b>Open in Employee Portal</b></a>" +
                    " or ";
            }

            // Show Agent View link
            htmlMessage +=
                "<a href='" + sowUrl + "'><b>Open in Agent View</b></a>";

            var customPayload = {
                body: {
                    contentType: "html",
                    content: htmlMessage
                }
            };

            var inputs = {};
            inputs.chat_id = chatId;
            inputs.payload = JSON.stringify(customPayload);
            inputs.credential_alias = this.getTeamsChatCredentialsAliasGr();

            try {
                sn_fd.FlowAPI.getRunner()
                    .action('sn_tcm_collab_hook.send_message_to_microsoft_teams_chat')
                    .inForeground()
                    .withInputs(inputs)
                    .run();
            } catch (ex) {
                gs.error("Failed to send custom HTML link to Teams: " + ex.getMessage());
            }
        }

        return result;
    },

    type: 'MSTeamsChatUtil'
});
\`\`\`

© 2026 Rohan Aditya`
    },
    {
        id: "1016",
        title: "Calling Flow Designer Flows from a Business Rule",
        category: "Tutorial",
        excerpt: "Learn how to invoke Flow Designer flows directly from a Business Rule using the generated code snippet, allowing you to reuse low-code automation from server-side scripts.",
        tags: ["Flow Designer","Business Rule","ServiceNow","FlowAPI","Automation"],
        date: "2026-09-06",
        views: 132,
        created: "2026-09-06T18:45:00Z",
        content: `

**Author: Rohan Aditya**

### Key Points Covered
- Calling Flow Designer from a Business Rule
- Using the generated FlowAPI code snippet
- Passing flow inputs
- Finding the Flow Internal Name
- Executing flows synchronously or asynchronously

Flow Designer is an excellent low-code automation platform, but sometimes your automation needs to start only after custom server-side logic executes.

Instead of duplicating Flow Designer logic inside a Business Rule, you can invoke the flow directly using **FlowAPI**.

The best part? ServiceNow generates most of the required code for you.

---

## Problem Statement

There are situations where a standard Flow trigger isn't enough.

For example:

- Perform complex validations before executing a flow.
- Execute a flow only under specific Business Rule conditions.
- Reuse existing Flow Designer logic.
- Combine scripted logic with low-code automation.

Rather than recreating the same automation in a Business Rule, you can simply call the Flow Designer flow.

---

## Solution Overview

ServiceNow provides a built-in option to generate the code required to execute a flow.

Simply copy the generated code, paste it into your Business Rule, populate the inputs, and you're done.


---

## Step 1 — Generate the Code Snippet

Open your Flow Designer flow.

Click the **three-dot menu** in the top-right corner and select:

**Create Code Snippet**

ServiceNow automatically generates the FlowAPI code required to invoke the flow.

Example:

\`\`\`javascript
(function() {

	try {

		var inputs = {};

		inputs['current'] = ; // GlideRecord
		inputs['changed_fields'] = ; // Array.Object
		inputs['table_name'] = 'change_request';

		// Execute asynchronously
		// sn_fd.FlowAPI.getRunner()
		//     .flow('global.my_flow')
		//     .inBackground()
		//     .withInputs(inputs)
		//     .run();

		// Execute synchronously
		sn_fd.FlowAPI.getRunner()
		    .flow('global.my_flow')
		    .inForeground()
		    .withInputs(inputs)
		    .run();

	} catch (ex) {

		gs.error(ex.getMessage());

	}

})();
\`\`\`

---

## Step 2 — Copy the Try/Catch Block

Since the generated snippet wraps everything inside an anonymous function, you usually only need the **try/catch** block.

Paste it directly into your Business Rule.

\`\`\`javascript
try {

	var inputs = {};

	inputs['current'] = current;
	inputs['changed_fields'] = changedFields;
	inputs['table_name'] = 'change_request';

	sn_fd.FlowAPI.getRunner()
		.flow('global.my_flow')
		.inForeground()
		.withInputs(inputs)
		.run();

} catch (ex) {

	gs.error(ex.getMessage());

}
\`\`\`

This keeps your Business Rule clean while reusing the generated FlowAPI code.

<div class="blog-image">
<img src="images/b16img1.png" alt="Business Rule Code" />
</div>

---

## Step 3 — Populate the Flow Inputs

Every input configured in the flow appears inside the **inputs** object.

Simply assign the required values before executing the flow.

Example:

\`\`\`javascript
inputs['current'] = current;
inputs['changed_fields'] = changedFields;
inputs['table_name'] = 'change_request';
\`\`\`

The input names must exactly match the Flow Designer input names.

---

## Step 4 — Find the Flow Internal Name

The generated code references the flow using its **Internal Name**.

Example:

\`\`\`javascript
.flow('global.afc__notify_tech_ops_team_about_implementation_status_and_implementation_notes_on_change')
\`\`\`

If you don't know the internal name, there are multiple ways to find it.

### Method 1 — Update Set

Navigate to:

**System Update Sets → Local Update Sets → Captured Updates**

Locate the Flow record and search for:

**internal_name**

Example:

\`\`\`
afc__notify_tech_ops_team_about_implementation_status_and_implementation_notes_on_change
\`\`\`

If the flow belongs to another application scope, prepend the scope name.

Example:

\`\`\`
global.afc__notify_tech_ops_team_about_implementation_status_and_implementation_notes_on_change
\`\`\`

---

### Method 2 — Using SN Utils

If you're using the **SN Utils** browser extension, open the Flow Designer record and execute the following slash command:

\`\`\`
/xml
\`\`\`

The XML representation of the flow opens immediately.

Simply search for:

\`\`\`
<internal_name>
\`\`\`

to locate the backend name used by FlowAPI.


---

## Foreground vs Background Execution

ServiceNow allows flows to execute either synchronously or asynchronously.

**Foreground**

The Business Rule waits until the flow completes.

\`\`\`javascript
.inForeground()
\`\`\`

**Background**

The Business Rule continues immediately while the flow executes in the background.

\`\`\`javascript
.inBackground()
\`\`\`

Choose the option that best suits your use case.

---

## Benefits

- No need to recreate Flow Designer logic
- Easy to integrate with Business Rules
- Uses ServiceNow-generated code
- Supports foreground and background execution
- Keeps automation modular
- Makes maintenance significantly easier
- Reuses existing Flow Designer configurations

---

## Final Result

Once the Business Rule conditions are met, the FlowAPI code executes and invokes the specified Flow Designer flow.

The Business Rule controls **when** the flow starts, while the Flow Designer continues to handle **how** the automation is performed.

This approach combines the flexibility of server-side scripting with the maintainability of Flow Designer, resulting in cleaner and more reusable ServiceNow solutions.

© 2026 Rohan Aditya`
    },
    {
        id: "1017",
        title: "Make Group By Option Visible by Default",
        category: "Tutorial",
        excerpt: "Make the Group By option visible by default in a ServiceNow Data Visualization by updating the visualization JSON.",
        tags: ["Data Visualization","Group By","ServiceNow","Reporting"],
        date: "2026-10-21",
        views: 0,
        created: "2026-10-21T11:00:00Z",
        content: `

**Author: Rohan Aditya**

### Key Points Covered
- Making the Group By option visible by default
- Updating the \`showAdditionalGroupBySelector\` property

By default, the **Group By** option in a ServiceNow Data Visualization is hidden. Users need to select **Show change group by** from the More actions menu to display it.

You can make the **Group By** option visible by default by updating one property in the visualization JSON.

---

## Steps to Make Group By Visible by Default

### 1. Open the Visualization Record

Open the required Data Visualization and copy its **sys_id** from the URL.

Use **SN Utils** to open the record directly in the ServiceNow Platform.

In the record, locate the **Properties** field. This field contains the JSON configuration of the visualization.

<div class="blog-image">
  <img src="images/b17img1.jpeg" alt="Data Visualization Properties field in Platform" />
</div>

---

### 2. Update the JSON Property

In the **Properties** field, search for:

\`\`\`
showAdditionalGroupBySelector
\`\`\`

You will find:

\`\`\`json
"showAdditionalGroupBySelector": false
\`\`\`

Change it to:

\`\`\`json
"showAdditionalGroupBySelector": true
\`\`\`

Save the record.

This change makes the **Group By** option visible automatically when the visualization loads.

---

## Result

After saving the record, reload the Data Visualization.

The **Group By** option will now be displayed automatically without selecting **Show change group by** from the More actions menu.

<div class="blog-image">
  <img src="images/b17img2.jpeg" alt="Group By option visible by default" />
</div>

---

That's it. Changing \`showAdditionalGroupBySelector\` from \`false\` to \`true\` makes the **Group By** option visible by default.

© 2026 Rohan Aditya`
    },
    {
        id: "1018",
        title: "Review Update Set: Find and Move Delete and Cross-Scope Captures",
        category: "Tutorial",
        excerpt: "Identify DELETE and cross-scope captures in ServiceNow Update Sets and move them to valid update sets using a single pop-up.",
        tags: ["ServiceNow","Update Sets","Cross-Scope","Customer Updates","GlideModal"],
        date: "2026-11-05",
        views: 0,
        created: "2026-11-05T11:00:00Z",
        content: `

**Author: Rohan Aditya**

### Key Points Covered
- Identifying DELETE and cross-scope captures
- Reviewing parent and child update sets
- Moving captures to valid update sets
- Creating new update sets directly from the pop-up

Every ServiceNow developer knows how difficult it can be to identify problematic customer updates when an update set contains hundreds of records.

Two common issues are:

- **DELETE captures:** Records that will be deleted when the update set is committed.
- **Cross-scoped captures:** Records captured in an update set belonging to a different application scope.

To simplify this process, I developed **Review Update Set**, a utility that identifies these captures and allows developers to move them to valid update sets from a single pop-up.

---

## 1. What Does It Do?

Review Update Set adds a button to the Update Set form. Clicking it opens a pop-up with two tabs:

- **Deletes:** Displays all customer updates with a DELETE action.
- **Cross Scoped:** Displays captures where the record's application scope differs from the update set's scope.

Each tab displays the total count and provides record details, including the record name, type, table, scope, action, updated by and update set.

You can also open the original record or customer update directly using the provided links.

<div class="blog-image">
    <img src="images/b18img1.png" alt="Review Update Set showing Deletes and Cross Scoped tabs" />
</div>

---

## 2. Parent and Child Update Set Support

The utility supports parent and child update sets at any depth.

You can:
- Review the parent update set along with all its children.
- Select and review an individual child update set.
- Enable or disable **Include child update sets** depending on your requirements.

<div class="blog-image">
    <img src="images/b18img2.png" alt="Reviewing parent and child update sets" />
</div>

---

## 3. Move Captures to Valid Update Sets

Finding problematic captures is only half the job. Review Update Set also allows you to move selected captures directly from the pop-up.

Select the required captures and click **Move to...**.

The target list displays two groups:

- **Valid:** Update sets belonging to the same application scope as the selected captures.
- **Other Scopes:** Update sets from different scopes, displayed but disabled.

Every capture is validated on the server before being moved.

<div class="blog-image">
    <img src="images/b18img3.png" alt="Selecting a valid target update set" />
</div>

### Create a New Update Set

If no In Progress update set exists in the required scope, you can create one directly from the pop-up.

Enter the update set name and click **Create**. The newly created update set is automatically selected as the target.

<div class="blog-image">
    <img src="images/b18img4.png" alt="Creating a new update set in the required application scope" />
</div>

After clicking **Move**, the utility refreshes the list and displays the number of successfully moved captures and any skipped captures with their reasons.

---

## 4. How It Is Built

All components are developed in the **Global** application scope using standard ServiceNow platform functionality.

| Component | Name | Purpose |
| :--- | :--- | :--- |
| UI Action | Review Update Set | Opens the review pop-up using GlideModal. |
| UI Page | review_update_set | Provides the review interface and move functionality. |
| Script Include | reviewUpdateSetAJAX | Handles queries, validations, moving captures and creating update sets. |
| ACLs | Access Controls | Control access to the review and update operations. |

**Important:** No custom tables are created, and no out-of-the-box records are modified. Moving a capture only changes the Update set field on its customer update record. The original record remains untouched.

---

## 5. Installation

1. Download the update set XML from the ServiceNow Share listing.
2. Navigate to **System Update Sets > Retrieved Update Sets**.
3. Select **Import Update Set from XML** and upload the downloaded file.
4. Open the retrieved update set and click **Preview Update Set**.
5. Resolve any preview problems and click **Commit Update Set**.
6. Open a local update set and verify that the **Review Update Set** button is available.

**Permissions:** Review access is controlled through the included ACLs. Moving captures requires write access to sys_update_xml, while creating update sets requires create access to sys_update_set. By default, move access is restricted to administrators.

---

## 6. Important Notes

- Only captures belonging to the reviewed update set or its children can be moved.
- The source update set can be in any state, including Complete.
- The target update set must be In Progress and belong to the same application scope as the selected capture.
- Duplicate captures already present in the target are skipped.
- Mixed-scope selections are validated individually.
- The target list displays up to 1,000 In Progress update sets.
- The utility was tested on a Personal Developer Instance. Test in sub-production before using it in Production.

---

## Try Review Update Set

I'm publishing **Review Update Set** on ServiceNow Share so other ServiceNow developers can use it in their own instances.

[Download Review Update Set – Find and Move Delete and Cross-Scope Captures](https://developer.servicenow.com/connect.do#!/share/contents/8712577_review_update_set_find_and_move_delete_and_crossscope_captures?t=PRODUCT_DETAILS)

The goal is simple: **Make update set reviews faster, safer and easier for ServiceNow developers.**

How do you review update sets before committing them? I'd love to hear your suggestions and any additional features you would like to see.

#ServiceNow #ServiceNowDeveloper #NowPlatform #UpdateSets

© 2026 Rohan Aditya`
    },
    {
        id: "1019",
        title: "Widget Broadcasting and Emitting in ServiceNow",
        category: "Tutorial",
        excerpt: "Learn how to communicate between ServiceNow Employee Center widgets using AngularJS $broadcast and $emit, with practical examples of sibling and parent-child widget communication.",
        tags: ["ServiceNow","Widget Development","AngularJS","Widget Communication","Employee Center"],
        date: "2026-11-23",
        views: 0,
        created: "2026-11-23T11:00:00Z",
        content: `

**Author: Rohan Aditya**

### Key Points Covered

- Communicating between independent ServiceNow widgets
- Using $rootScope.$broadcast() for sibling widget communication
- Using $scope.$emit() for child-to-parent communication
- Sending responses back using $scope.$broadcast()
- Understanding AngularJS scope hierarchy
- Common mistakes and best practices

ServiceNow widgets sometimes need to communicate with one another.

For example, imagine an Employee Center homepage with an incident filter on the left and an incident list on the right. When a user selects a state in the filter widget, the incident list should automatically refresh.

But how can two independent widgets communicate without directly referencing each other?

AngularJS provides two useful event methods:

- **$broadcast()** – Sends an event downward through the scope hierarchy.
- **$emit()** – Sends an event upward through the scope hierarchy.

Let's understand both with two practical examples.

---

## 1. Understanding Publisher and Subscriber

Every Service Portal widget gets its own AngularJS scope. These widget scopes descend from a common **$rootScope**.

This allows widgets to communicate using events.

We will implement two scenarios:

**Scenario 1 – Sibling Widget Communication**

An Incident State Filter broadcasts the selected state. An Incident List widget listens for that event and reloads the matching records.

**Scenario 2 – Parent and Child Widget Communication**

A child widget sends a selected priority to its parent using $emit(). The parent retrieves matching incidents and sends the response back using $broadcast().

---

## 2. Example 1 – Communicating Between Two Widgets Using $rootScope.$broadcast()

### Requirement

Create two widgets on the Employee Center homepage:

1. **KAP Incident State Filter** – Allows users to select an incident state.
2. **KAP Incident State List** – Displays incidents matching the selected state.

Both widgets are placed independently on the same page.

When the user selects a state, the filter widget broadcasts an event through $rootScope. The incident list widget subscribes to that event and reloads its data.

### Expected Result

The filter widget is placed in the 3-column layout, while the incident list occupies the 9-column layout.

When the user selects **On Hold**, the incident list automatically displays matching incidents.

<div class="blog-image">
    <img src="images/b19img1.jpeg" alt="Incident State Filter and Incident List communicating through rootScope broadcast" />
</div>

### How It Works

1. User selects an incident state.
2. Filter widget broadcasts an event using $rootScope.$broadcast().
3. Incident list widget receives the event using $scope.$on().
4. The subscriber calls its server script using c.server.get().
5. The server script retrieves matching incidents.
6. The incident list refreshes with the returned records.

### Publisher – KAP Incident State Filter

The publisher widget is responsible for broadcasting the selected state.

The important part is the $rootScope.$broadcast() call.

**Client Controller**

\`\`\`javascript
api.controller = function($rootScope) {
    var c = this;
    var EVENT_NAME = 'kap.incident.stateSelected';

    c.selected = ''; // '' means All

    c.select = function(state) {
        if (c.selected === state.value)
            return;

        c.selected = state.value;

        $rootScope.$broadcast(EVENT_NAME, {
            value: state.value,
            label: state.label
        });
    };
};
\`\`\`

Here:

- **EVENT_NAME** identifies the event.
- **value** contains the selected state value.
- **label** contains the display value.

The publisher does not need to know which widgets are listening.

### Subscriber – KAP Incident State List

The subscriber listens for the same event using $scope.$on().

When the event is received, it calls its server script to retrieve the matching incidents.

**Client Controller**

\`\`\`javascript
api.controller = function($scope) {
    var c = this;
    var EVENT_NAME = 'kap.incident.stateSelected';

    c.loading = false;

    $scope.$on(EVENT_NAME, function(evt, p) {
        c.loading = true;

        c.server.get({
            state: p.value,
            label: p.label
        }).then(function(r) {
            c.data.incidents = r.data.incidents;
            c.data.stateLabel = r.data.stateLabel;
        })['finally'](function() {
            c.loading = false;
        });
    });
};
\`\`\`

The subscriber receives the event payload and passes the selected state to its server script.

**Important:** The server script reads the values from the input object and retrieves the matching incident records using GlideRecordSecure.

### Why Use $rootScope.$broadcast() Here?

Both widgets are siblings. Neither widget is embedded inside the other.

Using $scope.$emit() from the filter widget would not reach the incident list because the list is not an ancestor of the filter.

By broadcasting from $rootScope, the event travels down through the scope hierarchy and can reach both widgets.

---

## 3. Understanding $broadcast() vs $emit()

Before moving to the second example, let's understand how these two methods work.

AngularJS scopes form a tree structure.

- **$broadcast()** travels downward from the scope where it is called.
- **$emit()** travels upward through the parent scopes.

### $broadcast() – Downward Communication

When $broadcast() is called on $rootScope, the event travels down to its child scopes and their descendants.

This makes it useful for sibling widgets that need to receive the same notification.

### $emit() – Upward Communication

When $emit() is called from a child widget, the event travels through its parent scopes until it reaches $rootScope.

It is useful when an embedded child widget needs to notify its parent.

### Key Differences

| Feature | $broadcast() | $emit() |
|---|---|---|
| Direction | Downward | Upward |
| Scope traversal | Current scope and descendants | Current scope and ancestors |
| Typical use | Parent to child or sibling widgets through root | Child to parent |
| Can stop propagation? | No | Yes, using event.stopPropagation() |
| Sibling communication | Possible through $rootScope | Not directly |

### A Common Shortcut – $rootScope.$emit()

Calling $emit() on $rootScope means the event has no parent scopes to travel through.

Only widgets listening through $rootScope.$on() will receive it.

This can also be used as a page-level event bus, but root listeners must be deregistered when the widget is destroyed.

\`\`\`javascript
// Publisher
$rootScope.$emit('kap.incident.stateSelected', payload);

// Subscriber
var off = $rootScope.$on(
    'kap.incident.stateSelected',
    handler
);

$scope.$on('$destroy', off);
\`\`\`

---

## 4. Example 2 – Child-to-Parent Communication Using $scope.$emit()

Now let's look at the opposite direction.

### Requirement

Create a parent widget that embeds a child widget.

The child widget displays incident priority buttons. When a user selects a priority:

1. Child widget sends the selected priority to its parent using $scope.$emit().
2. Parent widget receives the event.
3. Parent retrieves incidents matching the selected priority.
4. Parent sends the response back to the child using $scope.$broadcast().

### Expected Result – Before Selecting a Priority

The parent widget contains an embedded priority picker.

The child widget displays five priority options.

<div class="blog-image">
    <img src="images/b19img2.jpeg" alt="Embedded child priority picker before selecting a priority" />
</div>

### Step 1 – Create the Child Widget

Create a widget named:

**KAP Incident Priority Picker**

This widget is responsible for displaying priority choices and sending the selected value to its parent.

**Client Controller**

\`\`\`javascript
api.controller = function($scope) {
    var c = this;

    c.pick = function(p) {
        c.selected = p.value;
        c.ack = null;

        $scope.$emit('kap.priority.picked', {
            value: p.value,
            label: p.label
        });
    };

    // Listen for the parent's response
    $scope.$on('kap.priority.loaded', function(e, p) {
        c.ack = p;
    });
};
\`\`\`

When the user selects a priority, the child emits the event upward.

The child also registers a listener for the response from its parent.

### Step 2 – Create the Parent Widget

Create another widget named:

**KAP Incident Emit Parent**

The parent widget embeds the priority picker and listens for the event emitted by the child.

**Server Script**

The parent retrieves the child widget using $sp.getWidget().

\`\`\`javascript
(function() {
    data.picker = $sp.getWidget(
        'kap_incident_priority_picker',
        {}
    );
})();
\`\`\`

**HTML Template**

Render the child widget inside the parent using the sp-widget directive.

\`\`\`html
<sp-widget widget="c.data.picker"></sp-widget>
\`\`\`

Because the child widget is embedded inside the parent, its scope becomes part of the parent's scope hierarchy.

This is what allows the child to communicate upward using $emit().

### Step 3 – Listen for the Child Event

In the parent widget's client controller, listen for the event emitted by the child.

\`\`\`javascript
api.controller = function($scope) {
    var c = this;

    $scope.$on('kap.priority.picked', function(e, p) {

        e.stopPropagation();

        c.loading = true;

        c.server.get({
            priority: p.value
        }).then(function(r) {

            c.data.incidents = r.data.incidents;

            $scope.$broadcast('kap.priority.loaded', {
                label: p.label,
                count: r.data.incidents.length
            });

        })['finally'](function() {
            c.loading = false;
        });
    });
};
\`\`\`

Here:

- The parent receives the event using $scope.$on().
- stopPropagation() prevents the emitted event from continuing further upward.
- c.server.get() retrieves incidents matching the selected priority.
- $scope.$broadcast() sends the result back down to the child widget.

### Step 4 – Child Receives the Parent Response

The child widget already has a listener registered for:

\`\`\`javascript
kap.priority.loaded
\`\`\`

When the parent broadcasts this event, the child receives the response and updates its UI.

### Expected Result – After Selecting a Priority

For example, when the user selects **5 - Planning**, the child sends the priority to the parent.

The parent retrieves matching incidents and sends the result back to the child.

<div class="blog-image">
    <img src="images/b19img3.jpeg" alt="Priority selected and parent responding with matching incidents through broadcast" />
</div>

### How It Works

1. User selects a priority in the child widget.
2. Child calls $scope.$emit('kap.priority.picked').
3. Event travels upward through the scope hierarchy.
4. Parent receives the event using $scope.$on().
5. Parent calls its server script using c.server.get().
6. Parent retrieves matching incidents.
7. Parent calls $scope.$broadcast('kap.priority.loaded').
8. Child receives the response and updates its UI.

**Key takeaway:** $emit() sends information from child to parent, while $broadcast() sends the response from parent to child.

---

## 5. Common Mistakes and Best Practices

While implementing widget communication, there are a few important things to remember.

**1. Event Timing**

Broadcasting is fire-and-forget.

If the publisher sends an event before the subscriber registers its listener, the event will be missed.

For this reason, broadcast events in response to user actions and make sure subscribers load sensible default data independently.

**2. Avoid Memory Leaks**

Using $rootScope.$on() creates a listener that can outlive the widget.

Prefer $scope.$on() when possible because AngularJS automatically removes the listener when the scope is destroyed.

If you use $rootScope.$on(), manually deregister it:

\`\`\`javascript
var off = $rootScope.$on('myEvent', handler);

$scope.$on('$destroy', off);
\`\`\`

**3. Use Unique Event Names**

Avoid generic event names such as:

\`\`\`javascript
'update'
'refresh'
'change'
\`\`\`

Instead, use meaningful and namespaced event names:

\`\`\`javascript
'kap.incident.stateSelected'
'kap.priority.picked'
'kap.priority.loaded'
\`\`\`

This reduces the chances of conflicts with other widgets or ServiceNow functionality.

**4. Keep Payloads Small**

Pass only the required information.

For example:

\`\`\`javascript
{
    value: '3',
    label: 'On Hold'
}
\`\`\`

Avoid passing complete records, large objects, or unnecessary data.

**5. Validate Data on the Server**

Event payloads originate in the browser and should not be trusted.

Always validate incoming values in the Server Script and use GlideRecordSecure when retrieving records that must respect user ACLs.

**6. Remember That Events Are Page-Specific**

Widget events work within the current page's AngularJS scope hierarchy.

They do not automatically communicate across:

- Different browser tabs.
- Different portal pages.
- Page refreshes.

For persistent or shareable state, consider URL parameters or server-side storage.

**7. Multiple Widget Instances**

If multiple filter widgets exist on the same page, a broadcast from one can trigger every matching subscriber.

Use an instance identifier in the payload when widgets need to distinguish between different publishers.

**8. Test on the Actual Portal**

Page Designer preview may render widgets inside an editor frame.

Always validate the interaction on the actual Employee Center portal page.

---

## 6. Alternative Ways to Share Data Between Widgets

Broadcasting and emitting are not the only ways to communicate between widgets.

Depending on your requirement, you can consider the following approaches.

| Approach | Good For | Trade-off |
|---|---|---|
| $rootScope.$broadcast() | One-time notifications between widgets on the same page | Late subscribers miss earlier events |
| Shared Angular Service | Sharing reusable or persistent client-side state | Both widgets depend on the shared service |
| URL Parameters | Maintaining filters across refreshes and shareable URLs | Requires URL and parameter handling |
| spUtil.recordWatch() | Reacting to record changes on the server | Watches data changes, not user clicks |
| Embedded Widgets | Communication between closely related parent and child widgets | Creates a parent-child dependency |

### Which Approach Should You Choose?

- Use **$broadcast()** when something happens and multiple widgets need to be notified.
- Use **$emit()** when an embedded child widget needs to notify its parent.
- Use a **Shared AngularJS Service** when multiple widgets need access to shared state.
- Use **URL Parameters** when the selected filter should survive page refreshes or be shareable.
- Use **spUtil.recordWatch()** when you need to react to changes made to records on the server.

---

## 7. What Was Built in This Example?

The implementation includes four custom widgets in the Employee Center application scope.

| Component | Widget ID | Purpose |
|---|---|---|
| Incident State Filter | kap_incident_state_filter | Publishes selected incident state |
| Incident State List | kap_incident_state_list | Subscribes to state selection and loads incidents |
| Incident Emit Parent | kap_incident_emit_parent | Receives priority selection and sends the response |
| Incident Priority Picker | kap_incident_priority_picker | Child widget that emits the selected priority |

### Employee Center Page Placement

- Incident State Filter is placed in the 3-column layout.
- Incident State List is placed in the 9-column layout.
- Emit Parent is placed below the incident list in the same 9-column layout.
- Priority Picker is embedded inside the Emit Parent widget.

The widgets are implemented on the Employee Center homepage:

\`ec_standard_home\`

---

## 8. Download Update Set

The complete implementation is available in the GitHub repository.

⬇ **[Download KAP_WidgetBroadcasting_EC_RA_V1 Update Set](https://github.com/aytid/servicenow/blob/main/KAP_WidgetBroadcasting_EC_RA_V1.xml)**

**Update Set:** KAP_WidgetBroadcasting_EC_RA_V1

**Application Scope:** Employee Center

Import the XML into your ServiceNow instance and review the captured records before committing the update set.

---

## Final Result

With widget broadcasting and emitting, we can establish communication between independent ServiceNow widgets without tightly coupling their implementations.

In this example, we implemented two practical scenarios:

**Scenario 1 – Sibling Widget Communication**

Incident State Filter → $rootScope.$broadcast() → Incident State List → Server Call → Updated Incident List.

**Scenario 2 – Parent and Child Widget Communication**

Priority Picker → $scope.$emit() → Parent Widget → Server Call → $scope.$broadcast() → Child Widget.

These techniques are particularly useful when building interactive dashboards, custom Employee Center pages, filters, reports, and reusable Service Portal components.

Remember the basic direction:

- **$emit() – Up:** Child to parent.
- **$broadcast() – Down:** Parent to child.
- **$rootScope.$broadcast() – Across:** Communicate between widgets through the page's root scope.

© 2026 Rohan Aditya
`
    },
    {
        id: "1020",
        title: "Dynamic Trend By, Date Range Filter and Single Score in UI Builder",
        category: "Tutorial",
        excerpt: "Add a Day/Week/Month/Year dropdown and a Created date range filter to a ServiceNow technical dashboard, for Platform Analytics reports (Trend by) and Performance Analytics indicators (Time aggregation), plus a Single Score for the filtered range.",
        tags: ["UI Builder","Data Visualization","Trend By","Filter","Advanced Dashboards","Performance Analytics","Single Score"],
        date: "2026-12-17",
        views: 0,
        created: "2026-12-17T11:00:00Z",
        content: `

**Author: Rohan Aditya**

### Key Points Covered

- Changing a Data Visualization's **Trend by** from a dropdown (Day, Week, Month, Year)
- Binding the Trend by property to a script that reads a client state parameter
- Adding a **Created** date range filter to a technical dashboard
- Wiring the filter with the \`mergePARFilters\` client script include
- Doing the same for a **Performance Analytics indicator** by binding its **Time aggregation**
- Adding a **Single Score** that totals the Cases in the filtered date range, from an **indicator** (Sum of selected period) or a **table**

A time-series chart in UI Builder has a fixed **Trend by**, for example "Month by Created". Users often want to switch between daily, weekly, monthly and yearly views, and narrow the chart to a date range, without opening the editor.

This article covers two kinds of chart:

- **Part 1:** Platform Analytics reports, where the Data Visualization uses a **Table** data source
- **Part 2:** Performance Analytics indicators, where it uses an **Indicator** data source
- **Part 3:** a Single Score that shows how many Cases were created in the chosen date range

Both parts share the same two controls above the chart:

- A **Trend by** dropdown with Day, Week, Month and Year
- A **Created** date range filter with a calendar and preset ranges

<div class="blog-image">
  <img src="images/b20img1.png" alt="Date range filter and Trend by dropdown above the chart" />
</div>

---

## Part 1: Platform Analytics Reports (Table Data Source)

## How It Works

- The dropdown writes the chosen period to a client state parameter called \`trendFrequency\`.
- The chart's **Trend by** property is bound to a script that reads \`trendFrequency\` and returns the matching interval.
- The date filter fires **Filter applied**. A client script merges the filter into a client state parameter called \`parFilters\`.
- The chart's **Filter configurations** is bound to \`@state.parFilters\`, so it re-queries when the filter changes.

---

## Steps to Configure

### 1. Create the Client State Parameters

In **Data and scripts > Client state parameters**, add:

- \`trendFrequency\`: String, initial value \`month\`
- \`parFilters\`: JSON, initial value \`[]\`
- \`encodedQueries\`: JSON, initial value \`{}\`

If \`parFilters\` is missing, the filter has nowhere to publish its value and the chart never changes.

<div class="blog-image">
  <img src="images/b20img2.png" alt="Client state parameters" />
</div>

---

### 2. Add the Dropdown

Add a **Dropdown** component above the chart. Set **Label** to "Trend by" and **List items** to:

\`\`\`json
[{"id":"day","label":"Day"},
 {"id":"week","label":"Week"},
 {"id":"month","label":"Month"},
 {"id":"year","label":"Year"}]
\`\`\`

Keep **Selection** as Single and set **Selected items** to \`["month"]\` so Month is the default. On the Styles tab, set **Width** to 160 px to keep it compact.

<div class="blog-image">
  <img src="images/b20img3.png" alt="Dropdown list items and default selection" />
</div>

---

### 3. Map the Dropdown Event

On the Dropdown's **Events** tab, add an event mapping:

- Event: **Selected items changed**
- Handler: **Set client state parameter**
- Client State Parameter Name: \`trendFrequency\`
- Value: the event payload pill \`value\`

The payload is an array such as \`["week"]\`. The Trend by script handles that in the next step.

<div class="blog-image">
  <img src="images/b20img4.png" alt="Selected items changed sets trendFrequency" />
</div>

---

### 4. Bind the Chart's Trend By to a Script

Select the Data Visualization, hover over **Trend by**, click the bind icon and switch to script mode. Use:

\`\`\`javascript
function evaluateProperty({api, helpers}) {
  // Dropdown "Selected items changed" passes an array, e.g. ["week"]
  let freq = api.state.trendFrequency;
  if (Array.isArray(freq)) freq = freq[0];
  // Dropdown ids map to trend intervals ('date' = daily)
  const intervals = { day: 'date', week: 'week', month: 'month', year: 'year' };
  freq = intervals[freq] || 'month';
  return {
    trendByCalendar: 'standard',
    trendByFields: [{
      field: 'sys_created_on',
      metric: '<your metric id>'
    }],
    trendByFrequency: freq,
    trendByMinuteInterval: null
  };
}
\`\`\`

**Daily is "date", not "day".** The valid intervals match the report interval choices: hour, date, week, month, quarter, year. Sending "day" makes the chart show "Unable to display content". "dayofweek" groups by weekday (Mon to Sun), which is a different result.

**Metric id:** before you bind the property, the static Trend by value holds \`trendByFields[0].metric\`. Copy that id into the script. Update the script if you change the metric later.

<div class="blog-image">
  <img src="images/b20img5.png" alt="Trend by script" />
</div>

---

### 5. Add the Date Filter

Add a **Filter** component above the dropdown:

- Filter type: **Date**
- Filter label: "Created"
- Data to filter: **Tables > Case > Created**
- Date filter view: **Calendar with relative ranges**

<div class="blog-image">
  <img src="images/b20img6.png" alt="Filter configured for Case Created" />
</div>

---

### 6. Create the Apply PAR Filters Client Script

On a technical dashboard the filter needs a client script to reach the chart. In **Data and scripts > Client scripts**, create "Apply PAR Filters":

\`\`\`javascript
function handler({api, event, helpers, imports}) {
    const mergePARFiltersV2 = imports['global.mergePARFilters']().v2;
    const { appliedFilters } = event.payload;
    api.setState('parFilters', ({ currentValue, api }) => {
        const { parFilters, encodedQueries } = mergePARFiltersV2(currentValue, appliedFilters);
        api.setState('encodedQueries', encodedQueries);
        return parFilters;
    });
}
\`\`\`

Click **Apply**, then reopen the script and add \`mergePARFilters\` under **Client script includes**.

**Tip:** apply the code before switching to the includes tab. Switching tabs first can discard what you typed and save an empty handler. The filter then does nothing and shows no error.

<div class="blog-image">
  <img src="images/b20img7.png" alt="Apply PAR Filters client script" />
</div>

---

### 7. Attach the Script to the Filter

On the Filter's **Events** tab, under **Filter applied**, add the handler **Apply PAR Filters**. Check that the chart's **Data update > Follow filters** is on, then save the page.

<div class="blog-image">
  <img src="images/b20img8.png" alt="Filter applied runs Apply PAR Filters" />
</div>

---

## Result (Reports)

Open the saved page with **Preview > Open URL path**. Switching between Day, Week, Month and Year changes the x-axis, and choosing a range in the Created filter narrows the chart. Both work together.

<div class="blog-image">
  <img src="images/b20img9.png" alt="Chart trended by Day" />
</div>

Preview does not always draw the chart while there are unsaved changes, so save before testing.

---

---

## Part 2: Performance Analytics Indicators

An indicator chart has no **Trend by**. The period is set by the **Time aggregation** on the chart's **Metric**, for example "By week SUM +". The same dropdown can drive it: bind the Metric to a script that reads \`trendFrequency\`.

What is different from reports:

- **Daily** uses the indicator's own daily scores. Week, Month and Year use time series aggregations.
- You can only aggregate to the **same or a coarser** period than the indicator collects. A daily indicator gives the most options.
- The chart shows **collected scores**, so the indicator needs a data collection job.

---

### 1. Create the Indicator

Create an **Automated Indicator** on a daily indicator source. Here we use the base system source **Cases.New** with Aggregate **Count**.

<div class="blog-image">
  <img src="images/b20img10.png" alt="Automated indicator on the Cases.New source" />
</div>

---

### 2. Collect Historical Scores

Create a data collection job with **Run** On Demand, **Operator** Relative, from **365 days ago** to **0 days ago**. Add the indicator in the **Indicators** related list and click **Execute Now**. A year of daily scores took about three minutes on a development instance.

<div class="blog-image">
  <img src="images/b20img11.png" alt="Historic data collection job" />
</div>

---

### 3. Add the Indicator Chart

Duplicate the existing chart and change the copy's data source to the indicator (**data source menu > Edit**). Indicator charts show **Metric** and **Date range** instead of Trend by.

<div class="blog-image">
  <img src="images/b20img12.png" alt="Indicator data source and Metric" />
</div>

---

### 4. Find the Time Aggregation Values

Set each **Time aggregation** once by hand, save, and check how UI Builder stores it in the chart's \`metrics\` property. The values found were:

| Dropdown | Time aggregation | frequency | frequencyInterval |
|---|---|---|---|
| day | Daily | 10 | (none) |
| week | By week SUM + | 20 | WEEK_PLUS |
| month | By month SUM + | 40 | MONTH_PLUS |
| year | By year SUM + | 80 | YEAR_PLUS |

The **+** variants include the current partial period. Use **AVG** instead of SUM for percentage indicators.

<div class="blog-image">
  <img src="images/b20img13.png" alt="Time aggregation options" />
</div>

---

### 5. Bind the Metric to a Script

Hover over the metric card, click the bind icon and switch to script mode:

\`\`\`javascript
function evaluateProperty({api, helpers}) {
  let freq = api.state.trendFrequency;
  if (Array.isArray(freq)) freq = freq[0];
  // Time series aggregations (pa_aggregates sys_ids)
  const options = {
    day:   { aggregateIndicator: '', frequency: 10 },
    week:  { aggregateIndicator: '76ae2900eb31020065deac6aa206fe30', frequency: 20, frequencyInterval: 'WEEK_PLUS' },
    month: { aggregateIndicator: '1d7a2073eb21020065deac6aa206fe5c', frequency: 40, frequencyInterval: 'MONTH_PLUS' },
    year:  { aggregateIndicator: '6e4fad00eb31020065deac6aa206fe4e', frequency: 80, frequencyInterval: 'YEAR_PLUS' }
  };
  const t = options[freq] || options.month;
  return [Object.assign({
    id: '<metric id>',
    dataSource: '<data source id>',
    axisId: 'primary',
    numberFormat: { customFormat: false }
  }, t)];
}
\`\`\`

Copy \`<metric id>\` and \`<data source id>\` from the chart's \`metrics\` property. The aggregation sys_ids are base system records, but check them on your instance.

**Tip:** click in the editor and type and delete a character before **Apply**, so UI Builder registers the change.

<div class="blog-image">
  <img src="images/b20img14.png" alt="Metric bound to a script" />
</div>

---

### 6. Date Filter

The duplicated chart keeps **Filter configurations** bound to \`@state.parFilters\` and **Follow filters** on, so the Created filter works straight away. The filter's default **KPI'S** entry applies the range to indicators.

---

## Result (Indicators)

Switching the dropdown changes both charts together, and the weekly and monthly indicator totals match the report chart. The date filter narrows both.

<div class="blog-image">
  <img src="images/b20img15.png" alt="Week view for the report chart and the indicator chart" />
</div>

<div class="blog-image">
  <img src="images/b20img16.png" alt="Last 3 months applied to both charts" />
</div>

Viewers can also change the time aggregation themselves in **KPI Details** if you do not need a dashboard control.

---

## Part 3: Single Score for the Filtered Date Range

Goal: a Single Score that shows how many Cases were created in the range chosen in the **Created** filter, for example 1 November to 31 December.

There are two supported ways to build it, both placed on the page with a **Saved data visualization** component:

- **Option A: Indicator Single Score** with **Show data for selected period as Sum**
- **Option B: Table Single Score** (Case, COUNT)

By default an indicator Single Score shows only the **latest period's score** (for example December's 1), even with a range applied. Setting it to **Sum** makes it add up the daily scores in the range.

---

### Option A: Indicator Single Score

**1. Count only standard Cases.** On the indicator's **Additional conditions** tab add **Task type is Case**, then re-run its historic data collection job. Put the condition on the indicator, not on the shared **Cases.New** source, which base system indicators also use. Without it, Case subtypes such as Projects are counted (6 instead of 5 here).

**2. Create the visualization.** In **Platform Analytics > Libraries > Data visualizations**, create a **Single score** with the indicator as data source, then:

- **Time aggregation:** Daily
- **Date range:** turn on **Apply date range** (lets the dashboard filter apply)
- **Show data for selected period as:** **Sum** (options: Latest score, Sum, Avg)
- **Chart title:** "New cases - indicator (filtered range)"

<div class="blog-image">
  <img src="images/b20img21.png" alt="Indicator Single Score with Apply date range and Sum" />
</div>

**3. Add it to the dashboard** with a **Saved data visualization** component and save.

With **2026-11-01 to 2026-12-31** applied it shows **5**, labelled "Sum for Nov 1 - Dec 17", plus the change against the previous period and a trend line. The range stops at the last collected score (today), and with no filter it uses its own default range (3 months).

<div class="blog-image">
  <img src="images/b20img22.png" alt="Indicator Single Score showing 5 for November to December" />
</div>

---

### Option B: Table Single Score

A **Case, COUNT** Single Score counts the records the date filter lets through, which is the total for the range. Steps 1 to 4 below.

---

### B1. Create the Visualization in the Library

Open **Platform Analytics > Libraries > Data visualizations** and click **Create data visualization**. Give it a name and keep the type as **Single score**.

<div class="blog-image">
  <img src="images/b20img17.png" alt="Data visualizations library" />
</div>

---

### B2. Configure It

- **Data source:** Case, with the custom condition **Task type is Case** (otherwise Case subtypes such as Projects are counted too)
- **Metric:** COUNT
- **Header and border:** Chart title "New cases (filtered range)"
- **Display settings:** Score alignment Center, Score size XL

Save.

<div class="blog-image">
  <img src="images/b20img18.png" alt="Single score configured in the designer" />
</div>

---

### B3. Add It to the Dashboard

In UI Builder, add a **Saved data visualization** component below the charts and select the visualization in its **Visualization** field. Save the page.

There is no Filter configurations setting on this component, but it follows the page's Created filter automatically.

<div class="blog-image">
  <img src="images/b20img19.png" alt="Saved data visualization on the page" />
</div>

---

### B4. Result

With **2026-11-01 to 2026-12-31** applied, the table Single Score shows **5**: the 4 November and 1 December Cases in the Case chart. With no filter it shows the full total.

<div class="blog-image">
  <img src="images/b20img20.png" alt="Single Score showing 5 for November to December" />
</div>

**Why not the Single score component directly?** On this instance it is not offered in UI Builder's Add content panel. It can be added by editing the page definition, but that is an undocumented workaround, so the Saved data visualization is the safer route.

---

That's it. One client state parameter drives the **Trend by** of report charts and the **Time aggregation** of indicator charts, the documented \`mergePARFilters\` handler adds a date range filter for all of them, and a Saved data visualization gives a Single Score for the filtered range, from either the indicator (Sum) or the table.

© 2026 Rohan Aditya
`
    },
    {
        id: "1021",
        title: "One-Way Incident Sync Between Two ServiceNow Instances",
        category: "Tutorial",
        excerpt: "Send Incidents from one ServiceNow instance to another with OAuth 2.0, a Scripted REST API and event-driven Script Includes, with automatic retries, no duplicates and no reverse traffic.",
        tags: ["Integration","REST API","OAuth","Incident","Script Include","Business Rule","eBonding"],
        date: "2026-12-24",
        views: 0,
        created: "2026-12-24T11:00:00Z",
        content: `

**Author: Rohan Aditya**

### Key Points Covered

- Sending Incidents from one ServiceNow instance to another, in one direction only
- Securing the call with **OAuth 2.0 client credentials** and a dedicated integration user
- Receiving Incidents through a **Scripted REST API** that creates or updates without duplicates
- Sending in the background with a **Business Rule**, an **event** and a **Script Action**
- Retrying temporary failures automatically
- Testing that data flows A to B, and that nothing flows back

A one-way feed is simpler and safer than a two-way sync. Only one instance can change the shared fields, so there are no loops and no conflicting edits.

In this article, **Instance A** is the source and **Instance B** is the target. Creates and updates on A appear on B. Edits made directly on B stay on B, and A's next update overwrites them if they touch a synced field.

<div class="blog-image">
  <img src="images/b21img1.png" alt="One-way flow: Instance A posts Incidents to Instance B, with no reverse traffic" />
</div>

> **Placeholders:** \`instance-a\` and \`instance-b\` stand for your own instance names, the part before \`.service-now.com\`. Replace them everywhere, including in the scripts. \`<namespace>\` is the API namespace that Instance B generates in Step 5.

---

## How It Works

1. An Incident is created on A, or one of its synced fields changes.
2. A Business Rule queues the event \`incident.ebond.sync\`, so the user's save is never held up.
3. A Script Action processes the event and calls the sender Script Include.
4. The sender gets an OAuth token from B and posts the Incident as JSON.
5. The receiver on B validates the payload, then creates or updates the matching Incident.
6. On the first successful send, A stores the \`sys_id\` of B's record, so later updates reach the same Incident.

**Fields synced:** \`short_description\`, \`description\`, \`impact\` and \`urgency\`.

### What Goes Where

Putting a component on the wrong side is the most common one-way mistake.

| Instance A (source) | Instance B (target) |
| --- | --- |
| Outbound OAuth provider | Integration user \`svc_instance_a\` |
| REST Message \`Incident Sync to B\` | Inbound OAuth app and auth scope \`incident_sync_b\` |
| Script Include \`IncidentIntegrationSender\` | Script Include \`IncidentIntegrationReceiver\` |
| Event, Business Rule and Script Action | Scripted REST API with the \`Receive Incident\` resource |
| Two correlation fields on Incident | Two correlation fields on Incident |
| Property \`ebond.incident.peer_instance\` | Property \`ebond.incident.peer_instance\` |

B needs no REST Message, sender, event, Business Rule or Script Action. A needs no inbound OAuth app, Scripted REST API or receiver.

Want B to A instead? Swap every A and B in this guide, including users, scopes and URLs.

---

## Part 1: Set Up Instance B (Target)

### 1. Create the Integration User

Go to **All > User Administration > Users > New**.

| Field | Value |
| --- | --- |
| User ID | \`svc_instance_a\` |
| First / last name | ServiceNow / Integration A |
| Identity type | Machine |
| Web service access only | true |
| Active | true |
| Roles | \`itil\` |

Every Incident that A creates or updates on B is written by this user, which keeps the audit trail clear. Do not use a real person's account, and do not grant \`admin\` to make the integration work.

---

### 2. Create the Inbound OAuth App

Go to **All > System OAuth > Application Registry > New > New Inbound Integration Experience > OAuth - Client credentials grant**.

| Field | Value |
| --- | --- |
| Name | Instance A Integration |
| Grant type | Client credentials |
| OAuth application user | \`svc_instance_a\` |
| Auth scope | \`incident_sync_b\` (securely scoped) |

Also check that the system property \`glide.oauth.inbound.client.credential.grant_type.enabled\` is \`true\`.

1. Create the app with these values and save.
2. Copy the client ID and secret into your approved credential store. The secret is shown only once.
3. Pass them to Instance A's admin through that store, never by email or chat.

If the secret is lost, regenerate it and update the provider on A.

---

### 3. Add the Correlation Fields (Both Instances)

Go to **All > System Definition > Tables > Incident > Columns > New** and create these two fields **on both A and B**:

- \`u_source_instance\`: String (100)
- \`u_source_sys_id\`: String (100)

B uses them to find the existing copy when an update arrives. A uses them to remember B's record after the first send. Keep the names identical, because the scripts use them literally.

<div class="blog-image">
  <img src="images/b21img2.png" alt="The two correlation fields on the Incident table" />
</div>

The scripts also fill two out-of-the-box fields: \`correlation_id\`, set to \`instance-a:<A sys_id>\`, and \`correlation_display\`, set to \`eBond\` plus the other instance's name.

**Tip:** add both new fields to the Incident form on B, so support staff can see the link.

---

### 4. Set the Peer Instance Property (Both Instances)

Go to **All > System Properties > All Properties > New** and create \`ebond.incident.peer_instance\`, type **string**:

| Instance | Value | Used by |
| --- | --- | --- |
| B | \`instance-a\` | The receiver, which rejects any other source with HTTP 403 |
| A | \`instance-b\` | The sender, to identify its target |

---

### 5. Create the Scripted REST API

Go to **All > System Web Services > Scripted Web Services > Scripted REST APIs > New**.

| Field | Value |
| --- | --- |
| API name | Incident Integration API |
| API ID | \`incident_integration_api\` |
| Resource name | Receive Incident |
| HTTP method | POST |
| Relative path | \`/incidents\` |
| Requires authentication | true |
| Requires ACL authorization | true |

A custom endpoint lets B validate the payload and match it to an existing record before writing, rather than exposing the table directly.

Script for the **Receive Incident** resource:

\`\`\`javascript
(function process(/*RESTAPIRequest*/ request, /*RESTAPIResponse*/ response) {
    var result;
    try {
        var body = request.body ? request.body.data : null;
        result = new IncidentIntegrationReceiver().process(body);
    } catch (e) {
        gs.error('[eBond] Receive Incident failed: ' + e);
        result = { status: 500, body: { error: 'Internal error' } };
    }
    response.setStatus(result.status);
    response.setContentType('application/json');
    response.setBody(result.body);
})(request, response);
\`\`\`

The full path looks like this:

\`\`\`text
/api/<namespace>/incident_integration_api/incidents
\`\`\`

Copy the generated path exactly. The namespace differs on every instance, so do not guess it.

---

### 6. Allow the API in the Auth Scope

A securely scoped token can only call the APIs listed against its auth scope. Without this entry, A's POST is rejected even with a valid token.

Open the auth scope \`incident_sync_b\`, then go to **REST API Auth Scopes > New**:

| Field | Value |
| --- | --- |
| Name | incident_sync_b - Incident Integration API |
| REST API | Incident Integration API |
| Apply to all methods, versions and resources | true |

<div class="blog-image">
  <img src="images/b21img3.png" alt="REST API Auth Scope record linking the custom API to incident_sync_b" />
</div>

If the scope also lists the Table API and you do not need it, remove that entry.

---

### 7. Create the Receiver Script Include

Go to **All > System Definition > Script Includes > New**.

- **Name:** \`IncidentIntegrationReceiver\`
- **Accessible from:** This application scope only
- **Active:** true

It checks the sender, looks for an existing copy, and writes only the allowed fields. It searches by \`target_sys_id\` first, then by the two correlation fields, and inserts a new Incident only if neither finds a match.

\`\`\`javascript
var IncidentIntegrationReceiver = Class.create();
IncidentIntegrationReceiver.prototype = {
    initialize: function() {
        // The only instance allowed to send to this one (Instance A for B).
        this.PEER_INSTANCE = gs.getProperty('ebond.incident.peer_instance', 'instance-a');
        // Allowlisted fields from the JSON contract (schema_version 1).
        this.ALLOWED_FIELDS = ['short_description', 'description', 'impact', 'urgency'];
        this.CHOICE_FIELDS = ['impact', 'urgency'];
        this.SYS_ID_RE = /^[0-9a-f]{32}$/;
    },

    /**
     * Upsert a local Incident from the peer payload.
     * Returns {status: <http code>, body: <object>}.
     */
    process: function(body) {
        if (!body)
            return this._error(400, 'Empty request body');
        if (String(body.schema_version) !== '1')
            return this._error(400, 'Unsupported schema_version');

        var src = String(body.source_instance || '');
        var srcId = String(body.source_sys_id || '');
        var corr = String(body.correlation_id || '');
        if (!src || !srcId || !corr)
            return this._error(400, 'source_instance, source_sys_id and correlation_id are required');
        if (src !== this.PEER_INSTANCE)
            return this._error(403, 'Unexpected source_instance');
        if (!this.SYS_ID_RE.test(srcId))
            return this._error(400, 'source_sys_id is not a valid sys_id');

        // 1. Peer already knows our sys_id (record originated here).
        var gr = new GlideRecord('incident');
        var found = false;
        var target = String(body.target_sys_id || '');
        if (target && this.SYS_ID_RE.test(target) && gr.get(target))
            found = true;

        // 2. Otherwise look up by the peer's source keys.
        if (!found) {
            gr = new GlideRecord('incident');
            gr.addQuery('u_source_instance', src);
            gr.addQuery('u_source_sys_id', srcId);
            gr.setLimit(1);
            gr.query();
            found = gr.next();
        }
        if (!found)
            gr.initialize();

        // Allowlisted fields only, choice values validated.
        var fields = body.fields || {};
        for (var i = 0; i < this.ALLOWED_FIELDS.length; i++) {
            var f = this.ALLOWED_FIELDS[i];
            if (!fields.hasOwnProperty(f))
                continue;
            var val = String(fields[f] == null ? '' : fields[f]);
            if (this.CHOICE_FIELDS.indexOf(f) > -1 && !this._isValidChoice(f, val)) {
                gs.warn('[eBond] Ignored invalid choice ' + f + '=' + val + ' from ' + src);
                continue;
            }
            gr.setValue(f, val);
        }

        // Correlation keys: always point at the peer's copy of this record.
        gr.setValue('u_source_instance', src);
        gr.setValue('u_source_sys_id', srcId);
        if (!gr.getValue('correlation_id'))
            gr.setValue('correlation_id', corr);
        gr.setValue('correlation_display', 'eBond ' + src);

        var localId = found ? gr.update() : gr.insert();
        if (!localId)
            return this._error(500, 'Could not save Incident');

        gs.info('[eBond] ' + (found ? 'Updated ' : 'Created ') + gr.getValue('number') +
            ' from ' + src + ' ' + (body.source_number || srcId));

        return {
            status: found ? 200 : 201,
            body: {
                action: found ? 'updated' : 'created',
                sys_id: localId,
                number: gr.getValue('number'),
                correlation_id: gr.getValue('correlation_id')
            }
        };
    },

    _isValidChoice: function(field, value) {
        var ch = new GlideRecord('sys_choice');
        ch.addQuery('name', 'IN', 'incident,task'); // impact and urgency choices live on task
        ch.addQuery('element', field);
        ch.addQuery('value', value);
        ch.addQuery('inactive', false);
        ch.setLimit(1);
        ch.query();
        return ch.hasNext();
    },

    _error: function(status, message) {
        gs.warn('[eBond] Rejected inbound payload: ' + message);
        return { status: status, body: { error: message } };
    },

    type: 'IncidentIntegrationReceiver'
};
\`\`\`

A new Incident returns **201** and an update returns **200**. Repeat posts update the same record and never create a duplicate.

---

## Part 2: Set Up Instance A (Source)

### 8. Create the Outbound OAuth Provider

Go to **All > System OAuth > Application Registry > New > Connect to a third party OAuth Provider**.

| Field | Value |
| --- | --- |
| Name | OAuth Provider - Instance B |
| Client ID / Client Secret | From the app created in Step 2 |
| Default Grant type | Client Credentials |
| Token URL | \`https://instance-b.service-now.com/oauth_token.do\` |
| Send Credentials | As Basic Authorization Header |
| OAuth Entity Scope | \`incident_sync_b\` |

<div class="blog-image">
  <img src="images/b21img4.png" alt="OAuth provider for Instance B, with the client ID and secret hidden" />
</div>

When you rotate the secret, update both instances together.

---

### 9. Create the REST Message

Go to **All > System Web Services > Outbound > REST Message > New**.

| Field | Value |
| --- | --- |
| Name | \`Incident Sync to B\` |
| Endpoint | \`https://instance-b.service-now.com/api/<namespace>/incident_integration_api/incidents\` |
| Authentication type | OAuth 2.0 |
| OAuth profile | OAuth Provider - Instance B default_profile |
| HTTP headers | \`Content-Type\` and \`Accept\`, both \`application/json\` |

<div class="blog-image">
  <img src="images/b21img5.png" alt="REST Message Incident Sync to B, before the first OAuth token is requested" />
</div>

Save it, then add an HTTP method:

- **Name:** \`Send Incident\`
- **HTTP method:** POST
- **Authentication type:** Inherit from parent

<div class="blog-image">
  <img src="images/b21img6.png" alt="Send Incident HTTP method set to POST" />
</div>

Click **Get OAuth Token** and expect a success message. The yellow "tokens are not available" banner is normal until you do this.

Both names matter. The sender uses \`Incident Sync to B\` and \`Send Incident\` literally.

---

### 10. Create the Sender Script Include

Go to **All > System Definition > Script Includes > New** and name it \`IncidentIntegrationSender\`.

<div class="blog-image">
  <img src="images/b21img7.png" alt="IncidentIntegrationSender Script Include settings" />
</div>

\`\`\`javascript
var IncidentIntegrationSender = Class.create();
IncidentIntegrationSender.prototype = {
    initialize: function() {
        this.LOCAL_INSTANCE = gs.getProperty('instance_name');
        this.PEER_INSTANCE = gs.getProperty('ebond.incident.peer_instance', 'instance-b');
        this.REST_MESSAGE = 'Incident Sync to B';
        this.HTTP_METHOD = 'Send Incident';
        this.FIELDS = ['short_description', 'description', 'impact', 'urgency'];
        this.MAX_RETRIES = 3;          // re-queue transient failures (HTTP 5xx, timeouts)
        this.RETRY_DELAY_SECONDS = 60;
    },

    sendIncident: function(incidentSysId, attempt) {
        attempt = parseInt(attempt, 10) || 0;
        var gr = new GlideRecord('incident');
        if (!gr.get(incidentSysId)) {
            gs.error('[eBond] sendIncident: Incident not found ' + incidentSysId);
            return false;
        }

        var corr = gr.getValue('correlation_id') || (this.LOCAL_INSTANCE + ':' + gr.getUniqueValue());
        var payload = {
            schema_version: '1',
            source_instance: this.LOCAL_INSTANCE,
            source_sys_id: gr.getUniqueValue(),
            source_number: gr.getValue('number'),
            correlation_id: corr,
            fields: {}
        };
        // If the peer already holds a copy, tell it which record to update.
        if (gr.getValue('u_source_instance') == this.PEER_INSTANCE && gr.getValue('u_source_sys_id'))
            payload.target_sys_id = gr.getValue('u_source_sys_id');

        for (var i = 0; i < this.FIELDS.length; i++)
            payload.fields[this.FIELDS[i]] = gr.getValue(this.FIELDS[i]) || '';

        try {
            // Up to 3 quick tries in this run: transient HTTP 5xx from the platform
            // load balancer usually clears on an immediate fresh request.
            var resp, code, text;
            for (var t = 0; t < 3; t++) {
                var rm = new sn_ws.RESTMessageV2(this.REST_MESSAGE, this.HTTP_METHOD);
                rm.setRequestBody(JSON.stringify(payload));
                resp = rm.execute();
                code = resp.getStatusCode();
                text = resp.getBody();
                if (code > 0 && code < 500)
                    break;
                gs.sleep(2000);
            }

            if (code != 200 && code != 201) {
                gs.error('[eBond] ' + gr.getValue('number') + ' -> ' + this.PEER_INSTANCE +
                    ' failed HTTP ' + code + ' (attempt ' + (attempt + 1) + ', server ' + resp.getHeader('Server') + ', txn ' + resp.getHeader('X-Transaction-ID') + ', user ' + gs.getUserName() + '): ' + (resp.getErrorMessage() || text));
                if (code >= 500 || code <= 0)
                    this._scheduleRetry(gr, attempt);
                return false;
            }

            var res = (JSON.parse(text) || {}).result || {};
            // First successful send: store the peer's sys_id so later updates hit the same record.
            if (res.sys_id && (gr.getValue('u_source_sys_id') != res.sys_id || !gr.getValue('correlation_id'))) {
                gr.setValue('u_source_instance', this.PEER_INSTANCE);
                gr.setValue('u_source_sys_id', res.sys_id);
                gr.setValue('correlation_id', corr);
                gr.setValue('correlation_display', 'eBond ' + this.PEER_INSTANCE);
                gr.setWorkflow(false); // write-back must not trigger another sync
                gr.update();
            }
            gs.info('[eBond] ' + gr.getValue('number') + ' -> ' + this.PEER_INSTANCE + ' ' +
                (res.action || '') + ' ' + (res.number || '') + ' (HTTP ' + code + ')');
            return true;
        } catch (e) {
            gs.error('[eBond] sendIncident exception for ' + gr.getValue('number') + ' (attempt ' + (attempt + 1) + '): ' + e);
            this._scheduleRetry(gr, attempt); // e.g. token endpoint briefly unavailable
            return false;
        }
    },

    _scheduleRetry: function(gr, attempt) {
        if (attempt + 1 > this.MAX_RETRIES) {
            gs.error('[eBond] ' + gr.getValue('number') + ' gave up after ' + (attempt + 1) + ' attempts. Resend manually.');
            return;
        }
        var when = new GlideDateTime();
        when.addSeconds(this.RETRY_DELAY_SECONDS * (attempt + 1));
        gs.eventQueueScheduled('incident.ebond.sync', gr, gr.getUniqueValue(), String(attempt + 1), when);
        gs.warn('[eBond] ' + gr.getValue('number') + ' retry ' + (attempt + 1) + ' scheduled for ' + when.getDisplayValue());
    },

    type: 'IncidentIntegrationSender'
};
\`\`\`

Two details worth knowing:

- **Retries:** each run makes up to 3 quick tries. If B still returns a 5xx error or does not respond, the sender schedules up to 3 more runs, after 60, 120 and 180 seconds.
- **Write-back:** saving B's \`sys_id\` on A uses \`setWorkflow(false)\`, so it never triggers another send.

---

### 11. Register the Event

Go to **All > System Policy > Events > Registry > New**.

| Field | Value |
| --- | --- |
| Event name | \`incident.ebond.sync\` |
| Table | Incident |
| parm1 | Incident \`sys_id\` |
| parm2 | Retry attempt |

The two parameters are not fields on the form. They are the values the scripts pass, so record them in the **Description**.

<div class="blog-image">
  <img src="images/b21img8.png" alt="Event registration for incident.ebond.sync" />
</div>

---

### 12. Create the Business Rule

Go to **All > System Definition > Business Rules > New**.

| Field | Value |
| --- | --- |
| Name | eBond - Queue Incident Sync |
| Table | Incident |
| Advanced | true |
| When | after |
| Order | 200 |
| Insert / Update | true / true |

<div class="blog-image">
  <img src="images/b21img9.png" alt="Business Rule set to run after insert and update" />
</div>

On update, it queues an event only when a synced field changed, so unrelated edits create no traffic.

\`\`\`javascript
(function executeRule(current, previous /*null when async*/) {
    // One-way sync A -> B. Instance B never writes back to A, so no loop check is needed.
    if (current.operation() == 'update') {
        var fields = ['short_description', 'description', 'impact', 'urgency'];
        var changed = false;
        for (var i = 0; i < fields.length; i++) {
            if (current[fields[i]].changes()) {
                changed = true;
                break;
            }
        }
        if (!changed)
            return;
    }
    gs.eventQueue('incident.ebond.sync', current, current.getUniqueValue(), '0');
})(current, previous);
\`\`\`

No loop check is needed, because B never sends back. Add one if you later move to two-way.

---

### 13. Create the Script Action

Go to **All > System Policy > Events > Script Actions > New**.

- **Name:** Process Incident Sync
- **Event name:** \`incident.ebond.sync\`
- **Active:** true

<div class="blog-image">
  <img src="images/b21img10.png" alt="Script Action Process Incident Sync settings" />
</div>

\`\`\`javascript
try {
    // parm1 = Incident sys_id, parm2 = retry attempt (0 or blank for the first send)
    var attempt = /^\\d+$/.test(String(event.parm2)) ? parseInt(event.parm2, 10) : 0;
    new IncidentIntegrationSender().sendIncident(event.parm1, attempt);
} catch (e) {
    gs.error('[eBond] Process Incident Sync failed for ' + event.parm1 + ': ' + e);
}
\`\`\`

---

## Part 3: Test and Operate

### 14. Test the One-Way Flow

A one-way test has two halves: the forward path must work, and the reverse path must stay silent.

1. **On A, create an Incident.** Within about 10 seconds, a copy appears on B, created by \`svc_instance_a\`.
2. **On A, change the short description and urgency.** The same copy updates, and no new record appears on B.
3. **On A, change a field that is not synced**, such as Assignment group. Nothing is sent.
4. **On B, edit the synced copy.** Nothing changes on A, and no \`incident.ebond.sync\` events appear on B.
5. **On A, edit a synced field again.** A's values overwrite any local edits to synced fields on B.

In A's System Log, a successful first send looks like this:

\`\`\`text
[eBond] INC0010001 -> instance-b created INC0010001 (HTTP 201)
\`\`\`

The two numbers can differ, because each instance numbers its own Incidents. Delete the test Incidents on both instances afterwards.

---

### 15. Optional: Lock the Synced Fields on B

This stops people on B editing values that A will overwrite. Create a **UI Policy** on Incident on Instance B:

- **Condition:** \`u_source_instance\` is \`instance-a\`
- **Read only:** Short description, Description, Impact and Urgency

A UI Policy only affects forms. To block list and API edits too, add a write ACL, and make sure \`svc_instance_a\` can still write to those fields.

---

### 16. Already Running Two-Way? Switch to One-Way

Deactivate the reverse path rather than deleting it, so you can switch back later. The names below assume the reverse path mirrors this guide.

1. On B, deactivate the Business Rule \`eBond - Queue Incident Sync\`.
2. On B, deactivate the Script Action \`Process Incident Sync\`.
3. On B, optionally deactivate the REST Message \`Incident Sync to A\` and its OAuth provider.
4. On A, deactivate the inbound OAuth app \`Instance B Integration\`, and remove the Incident Integration API from the auth scope \`incident_sync_a\`. B can then no longer write to A.
5. On A, any loop check for \`svc_instance_b\` in the Business Rule can stay. It is harmless.
6. Run the tests in Step 14 again.

---

### Troubleshooting

Start with the **System Log on A**, filtered on messages containing \`[eBond]\`. B only logs what it received.

| Symptom | Likely cause |
| --- | --- |
| HTTP 401 from B | The token is missing or expired, or the custom API is not in \`incident_sync_b\` |
| HTTP 403 from B | \`source_instance\` does not match B's \`ebond.incident.peer_instance\`, or an ACL blocks \`svc_instance_a\` |
| HTTP 500 with an empty body and Server \`snow_adc\` | A temporary load balancer error. The request never reached B, and the sender retries it |
| "Error constructing REST Message/Method" | The REST Message or method name does not match the sender |
| Duplicates on B | The \`u_source_\` fields are missing or renamed on B |

This log from my own setup shows two of these faults: a missing access token, and a REST Message that could not be found by name.

<div class="blog-image">
  <img src="images/b21img11.png" alt="System Log on Instance A showing a missing token error and a REST Message error" />
</div>

---

That's it. Instance A stays the source of truth, every Incident on A has one copy on B, and nothing on B can write back.

© 2026 Rohan Aditya
`
    }
];

function getArticles() {
    const stored = localStorage.getItem('blog_articles');
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem('blog_articles', JSON.stringify(articlesData));
    return articlesData;
}

function saveArticles(articles) {
    localStorage.setItem('blog_articles', JSON.stringify(articles));
}

function getArticleById(id) {
    const articles = getArticles();
    return articles.find(a => a.id === id);
}

function incrementViews(id) {
    const articles = getArticles();
    const article = articles.find(a => a.id === id);
    if (article) {
        article.views = (article.views || 0) + 1;
        saveArticles(articles);
    }
}
