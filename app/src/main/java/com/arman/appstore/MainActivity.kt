package com.arman.appstore

import android.app.*
import android.os.*
import android.content.*
import android.graphics.Color
import android.net.Uri
import android.app.DownloadManager
import android.view.Gravity
import android.view.View
import android.widget.*
import org.json.JSONObject
import java.net.URL
import java.net.HttpURLConnection

class MainActivity : Activity() {
 private val blue=Color.rgb(26,115,232)
 private val ink=Color.rgb(32,33,36)
 private lateinit var content:LinearLayout
 private lateinit var search:EditText
 private val handler=Handler(Looper.getMainLooper())
 private var downloadId=-1L
 data class App(val name:String,val desc:String,val version:String,val category:String,val apk:String)
 private val apps=mutableListOf<App>()

 override fun onCreate(savedInstanceState:Bundle?) {
  super.onCreate(savedInstanceState)
  window.statusBarColor=Color.WHITE; window.navigationBarColor=Color.WHITE
  window.decorView.systemUiVisibility=View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
  val root=LinearLayout(this); root.orientation=LinearLayout.VERTICAL; root.setBackgroundColor(Color.WHITE)
  val header=LinearLayout(this); header.orientation=LinearLayout.VERTICAL; header.setPadding(20,18,20,12)
  header.addView(TextView(this).apply { text="ARMAN APP STORE"; textSize=22f; setTextColor(ink); setTypeface(null,1) })
  header.addView(TextView(this).apply { text="Apps • Games • Tools"; textSize=13f; setTextColor(Color.GRAY) })
  search=EditText(this).apply { hint="Search apps and games"; singleLine=true }
  header.addView(search,LinearLayout.LayoutParams(-1,52)); root.addView(header)
  val scroll=ScrollView(this); content=LinearLayout(this); content.orientation=LinearLayout.VERTICAL; content.setPadding(18,8,18,16); scroll.addView(content)
  root.addView(scroll,LinearLayout.LayoutParams(-1,0,1f))
  val nav=LinearLayout(this); nav.gravity=Gravity.CENTER; nav.setBackgroundColor(Color.rgb(248,249,250))
  listOf("Games","Apps","Tools","Search","Account").forEach { label ->
   nav.addView(TextView(this).apply { text=label; gravity=Gravity.CENTER; textSize=12f; setTextColor(ink); setPadding(6,16,6,16); setOnClickListener { if(label=="Search") search.requestFocus() else render(label) } },LinearLayout.LayoutParams(0,-2,1f))
  }
  root.addView(nav); setContentView(root)
  search.addTextChangedListener(object:android.text.TextWatcher {
   override fun beforeTextChanged(s:CharSequence?,start:Int,count:Int,after:Int){}
   override fun onTextChanged(s:CharSequence?,start:Int,before:Int,count:Int){render("All")}
   override fun afterTextChanged(s:android.text.Editable?){}
  })
  loadApps()
 }

 private fun loadApps() {
  content.removeAllViews(); content.addView(TextView(this).apply { text="Loading apps…"; setTextColor(ink) })
  Thread {
   try {
    val c=URL("https://raw.githubusercontent.com/ARMAN3766/ARMAN-APP-STORE/main/apps.json").openConnection() as HttpURLConnection
    c.connectTimeout=15000; c.readTimeout=15000
    val data=JSONObject(c.inputStream.bufferedReader().use{it.readText()}).getJSONArray("apps")
    for(i in 0 until data.length()) {
     val o=data.getJSONObject(i)
     val d=o.optJSONObject("description")?.optString("bn") ?: o.optString("name")
     if(o.optBoolean("available",true)) apps.add(App(o.optString("name"),d,o.optString("version"),o.optString("category"),o.optString("apk")))
    }
    c.disconnect(); runOnUiThread { render("All") }
   } catch(e:Exception) { runOnUiThread { content.removeAllViews(); content.addView(TextView(this).apply { text="ইন্টারনেট সংযোগ পাওয়া যায়নি।"; setTextColor(ink) }); content.addView(Button(this).apply { text="Retry"; setOnClickListener { loadApps() } }) } }
  }.start()
 }

 private fun render(tab:String) {
  content.removeAllViews()
  content.addView(TextView(this).apply { text=if(tab=="All") "Discover apps" else tab; textSize=20f; setTextColor(ink); setTypeface(null,1); setPadding(0,8,0,14) })
  val q=search.text.toString().lowercase()
  val shown=apps.filter { (tab=="All" || tab=="Apps" || it.category.equals(tab,true)) && (q.isBlank() || it.name.lowercase().contains(q) || it.desc.lowercase().contains(q)) }
  if(shown.isEmpty()) content.addView(TextView(this).apply { text="কোনো অ্যাপ পাওয়া যায়নি"; setTextColor(Color.GRAY) })
  shown.forEach { a ->
   val card=LinearLayout(this); card.orientation=LinearLayout.VERTICAL; card.setPadding(16,14,16,14)
   card.background=android.graphics.drawable.GradientDrawable().apply { setColor(Color.rgb(248,249,250)); cornerRadius=22f }
   card.addView(TextView(this).apply { text="▣   "+a.name; textSize=18f; setTextColor(ink); setTypeface(null,1) })
   card.addView(TextView(this).apply { text=a.desc+"\nVersion "+a.version+" • "+a.category; textSize=13f; setTextColor(Color.DKGRAY); setPadding(0,8,0,8) })
   card.addView(Button(this).apply { text="Install"; setOnClickListener { beginDownload(a) } })
   val lp=LinearLayout.LayoutParams(-1,-2); lp.bottomMargin=14; content.addView(card,lp)
  }
 }

 private fun beginDownload(a:App) {
  if(!a.apk.startsWith("https://")) { Toast.makeText(this,"APK link unavailable",Toast.LENGTH_LONG).show(); return }
  val request=DownloadManager.Request(Uri.parse(a.apk)).setTitle(a.name).setDescription("Downloading from ARMAN APP STORE").setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE).setDestinationInExternalFilesDir(this,Environment.DIRECTORY_DOWNLOADS,"arman-app-store.apk")
  downloadId=(getSystemService(DOWNLOAD_SERVICE) as DownloadManager).enqueue(request)
  content.removeAllViews()
  content.addView(TextView(this).apply { text=a.name; textSize=20f; setTextColor(ink) })
  val bar=ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal); bar.max=100
  val status=TextView(this).apply { text="Preparing download…"; setTextColor(ink); setPadding(0,12,0,12) }
  content.addView(bar,LinearLayout.LayoutParams(-1,14)); content.addView(status)
  content.addView(Button(this).apply { text="Cancel download"; setOnClickListener { (getSystemService(DOWNLOAD_SERVICE) as DownloadManager).remove(downloadId); downloadId=-1L; status.text="Download cancelled" } })
  val task=object:Runnable {
   override fun run() {
    if(downloadId<0) return
    val cursor=(getSystemService(DOWNLOAD_SERVICE) as DownloadManager).query(DownloadManager.Query().setFilterById(downloadId))
    cursor?.use { if(it.moveToFirst()) {
     val total=it.getLong(it.getColumnIndexOrThrow(DownloadManager.COLUMN_TOTAL_SIZE_BYTES))
     val done=it.getLong(it.getColumnIndexOrThrow(DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR))
     val state=it.getInt(it.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS))
     if(total>0) { val pct=(done*100/total).toInt(); bar.progress=pct; status.text=pct.toString()+"% • "+(done/1048576)+" MB / "+(total/1048576)+" MB" }
     if(state==DownloadManager.STATUS_SUCCESSFUL) { downloadId=-1L; status.text="Download complete. ফাইলটি Downloads থেকে ইনস্টল করুন।"; return }
     if(state==DownloadManager.STATUS_FAILED) { downloadId=-1L; status.text="Download failed. আবার চেষ্টা করুন।"; return }
    } }
    handler.postDelayed(this,700)
   }
  }
  handler.postDelayed(task,500)
 }
}