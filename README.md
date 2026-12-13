# Louis Verbeke — Robotics & Mechanical Engineering

Personal portfolio with education, skills and seven project pages: a teleoperated tendon-driven robotic hand (BSc thesis), a Cartesian screwdriving machine, an automated table-setting system in VR, an autonomous delivery robot, a crate stacker, an Alt-Tab door sensor, and the robots and games where it all started.

[Visit the portfolio](https://lv5000000.github.io/)

The website uses plain HTML, CSS and JavaScript. GitHub Pages serves it directly from `main`; there is no build step or application framework.

## Projects

| Project | Type | Built with |
|---|---|---|
| [Teleoperating a Tendon-Driven Robotic Hand](https://lv5000000.github.io/robotic-orca-hand.html) | BSc thesis | Python, OpenCV, MediaPipe, Intel RealSense |
| [Cartesian Robotic Screwdriving Machine](https://lv5000000.github.io/screwdriving-machine.html) | BSc project | SolidWorks, FEM, 3D printing, stepper motors |
| [Automated Table Setting in VR](https://lv5000000.github.io/vr-table-setting.html) | Personal project | SolidWorks, Unity, C# |
| [Dumperbot, an Autonomous Delivery Robot](https://lv5000000.github.io/dumperbot.html) | BSc project | Arduino Mega, SolidWorks, 3D printing |
| [Crate Stacker](https://lv5000000.github.io/crate-stacker.html) | BSc project | SolidWorks, FEA, workshop manufacturing |
| [Alt-Tab Device](https://lv5000000.github.io/alt-tab-device.html) | Personal project | Arduino Nano, C++, Java, SolidWorks |
| [Where It Started](https://lv5000000.github.io/early-projects.html) | Early projects | Arduino, Raspberry Pi, Unity, C# |

## Repository layout

```text
index.html                 Portfolio homepage
*.html                     Project pages and error page
assets/
  css/                     Shared styling and responsive layouts
  js/                      Navigation, disclosures and date labels
  img/                     Portrait, icons and organisation logos
  projects/                Pictures, videos and documents, grouped by project
robots.txt, sitemap.xml    Guidance for search engines
```

## Local preview

With Python 3 installed, run from the repository root:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). The preview uses the same static files as the published site.

The layout is inspired by [Anton Kühr's portfolio](https://antonkuehr.github.io/akrobotics/) and written from scratch.

Project media and documents retain their original ownership. Organisation names and logos identify the relevant institutions and technologies.
