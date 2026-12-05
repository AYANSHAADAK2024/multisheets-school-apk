package com.school.multisheets

import android.app.Activity
import android.os.Bundle
import android.view.View
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast

class MainActivity : Activity() {
    private val prefs by lazy { getSharedPreferences("school_sheets", MODE_PRIVATE) }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        showSetup()
    }

    private fun showSetup() {
        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(32, 48, 32, 24)
        }
        val title = TextView(this).apply {
            text = "School Management — Multi Sheets"
            textSize = 22f
        }
        val info = TextView(this).apply {
            text = "আপনার Google Apps Script Web App URL এখানে দিন।"
            textSize = 16f
            setPadding(0, 20, 0, 16)
        }
        val url = EditText(this).apply {
            hint = "https://script.google.com/macros/s/.../exec"
            setSingleLine(true)
            textSize = 14f
            setText(prefs.getString("web_url", ""))
        }
        val open = Button(this).apply {
            text = "Save & Open"
            setOnClickListener {
                val value = url.text.toString().trim()
                if (!value.startsWith("https://script.google.com/")) {
                    Toast.makeText(this@MainActivity, "সঠিক Apps Script Web App URL দিন", Toast.LENGTH_LONG).show()
                } else {
                    prefs.edit().putString("web_url", value).apply()
                    showWebApp(value)
                }
            }
        }
        val note = TextView(this).apply {
            text = "প্রথমে README_BN.md অনুযায়ী Apps Script deploy করুন।"
            textSize = 13f
            setPadding(0, 20, 0, 0)
        }
        layout.addView(title)
        layout.addView(info)
        layout.addView(url)
        layout.addView(open)
        layout.addView(note)
        setContentView(layout)
    }

    private fun showWebApp(url: String) {
        val web = WebView(this)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.setSupportZoom(true)
        web.webViewClient = object : WebViewClient() {}
        web.webChromeClient = WebChromeClient()
        setContentView(web)
        web.loadUrl(url)
    }

    override fun onBackPressed() {
        showSetup()
    }
}
