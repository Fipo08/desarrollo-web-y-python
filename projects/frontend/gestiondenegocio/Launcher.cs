using System;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;

class Program
{
    static HttpListener server;
    static string DATOS_PATH;
    static string USUARIOS_PATH;

    [STAThread]
    static void Main()
    {
        string dir = Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location);
        Environment.CurrentDirectory = dir;
        DATOS_PATH = Path.Combine(dir, "datos.json");
        USUARIOS_PATH = Path.Combine(dir, "usuarios.json");

        var t = new Thread(() => Servir(dir));
        t.IsBackground = true;
        t.Start();

        Thread.Sleep(500);

        string url = "http://127.0.0.1:5893/index.html";
        string edge = @"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe";
        string chrome = @"C:\Program Files\Google\Chrome\Application\chrome.exe";

        if (File.Exists(edge))
            Process.Start(edge, "--app=" + url);
        else if (File.Exists(chrome))
            Process.Start(chrome, "--app=" + url);
        else
            Process.Start(url);

        Application.Run();
    }

    static void Servir(string dir)
    {
        try
        {
            server = new HttpListener();
            server.Prefixes.Add("http://127.0.0.1:5893/");
            server.Start();

            while (true)
            {
                var ctx = server.GetContext();
                var req = ctx.Request;
                var res = ctx.Response;

                if (req.Url.AbsolutePath == "/api/datos" && req.HttpMethod == "POST")
                {
                    using (var reader = new StreamReader(req.InputStream, Encoding.UTF8))
                    {
                        string json = reader.ReadToEnd();
                        File.WriteAllText(DATOS_PATH, json, Encoding.UTF8);
                    }
                    byte[] ok = Encoding.UTF8.GetBytes("{\"exito\":true}");
                    res.ContentType = "application/json";
                    res.ContentLength64 = ok.Length;
                    res.OutputStream.Write(ok, 0, ok.Length);
                }
                else if (req.Url.AbsolutePath == "/api/datos" && req.HttpMethod == "GET")
                {
                    if (File.Exists(DATOS_PATH))
                    {
                        byte[] data = File.ReadAllBytes(DATOS_PATH);
                        res.ContentType = "application/json";
                        res.ContentLength64 = data.Length;
                        res.OutputStream.Write(data, 0, data.Length);
                    }
                    else
                    {
                        byte[] err = Encoding.UTF8.GetBytes("null");
                        res.ContentType = "application/json";
                        res.OutputStream.Write(err, 0, err.Length);
                    }
                }
                else if (req.Url.AbsolutePath == "/api/usuarios" && req.HttpMethod == "POST")
                {
                    using (var reader = new StreamReader(req.InputStream, Encoding.UTF8))
                    {
                        string json = reader.ReadToEnd();
                        File.WriteAllText(USUARIOS_PATH, json, Encoding.UTF8);
                    }
                    byte[] okUsuarios = Encoding.UTF8.GetBytes("{\"exito\":true}");
                    res.ContentType = "application/json";
                    res.ContentLength64 = okUsuarios.Length;
                    res.OutputStream.Write(okUsuarios, 0, okUsuarios.Length);
                }
                else if (req.Url.AbsolutePath == "/api/usuarios" && req.HttpMethod == "GET")
                {
                    if (File.Exists(USUARIOS_PATH))
                    {
                        byte[] data = File.ReadAllBytes(USUARIOS_PATH);
                        res.ContentType = "application/json";
                        res.ContentLength64 = data.Length;
                        res.OutputStream.Write(data, 0, data.Length);
                    }
                    else
                    {
                        byte[] err = Encoding.UTF8.GetBytes("null");
                        res.ContentType = "application/json";
                        res.OutputStream.Write(err, 0, err.Length);
                    }
                }
                else
                {
                    string path = req.Url.AbsolutePath.TrimStart('/');
                    if (string.IsNullOrEmpty(path)) path = "index.html";

                    string filePath = Path.Combine(dir, path.Replace('/', Path.DirectorySeparatorChar));

                    if (File.Exists(filePath))
                    {
                        byte[] data = File.ReadAllBytes(filePath);
                        string ext = Path.GetExtension(filePath).ToLower();
                        switch (ext)
                        {
                            case ".html": res.ContentType = "text/html; charset=utf-8"; break;
                            case ".css": res.ContentType = "text/css"; break;
                            case ".js": res.ContentType = "application/javascript"; break;
                            case ".png": res.ContentType = "image/png"; break;
                            case ".ico": res.ContentType = "image/x-icon"; break;
                        }
                        res.ContentLength64 = data.Length;
                        res.OutputStream.Write(data, 0, data.Length);
                    }
                    else
                    {
                        res.StatusCode = 404;
                        byte[] err = Encoding.UTF8.GetBytes("404 Not Found");
                        res.OutputStream.Write(err, 0, err.Length);
                    }
                }
                res.OutputStream.Close();
            }
        }
        catch { }
    }
}
