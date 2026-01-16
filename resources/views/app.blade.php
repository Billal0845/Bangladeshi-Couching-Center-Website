<!DOCTYPE html>
   <html>
     <head>
       <meta charset="utf-8" />
       <meta name="viewport" content="width=device-width, initial-scale=1">
       <link rel='stylesheet' href='{{asset("css/nprogress.min.css")}}'/>
       <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&display=swap" rel="stylesheet">

       @viteReactRefresh
       @vite(['resources/css/app.css','resources/js/app.jsx'])
       @inertiaHead
     </head>
     <body>
       @inertia
     </body>
   </html>