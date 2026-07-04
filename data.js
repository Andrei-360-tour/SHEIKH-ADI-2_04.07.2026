var APP_DATA = {
  "scenes": [
    {
      "id": "0-overview1",
      "name": "OVERVIEW1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.3926037168773213,
        "pitch": 0.20530418769924452,
        "fov": 1.3412181875493232
      },
      "linkHotspots": [
        {
          "yaw": -0.08717305605193815,
          "pitch": 0.05157316961815184,
          "rotation": 0,
          "target": "1-overview2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-overview2",
      "name": "OVERVIEW2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.06259873257608106,
        "pitch": -0.011559061389945668,
        "fov": 1.3412181875493232
      },
      "linkHotspots": [
        {
          "yaw": -0.06259873257608106,
          "pitch": -0.011559061389945668,
          "rotation": 0,
          "target": "0-overview1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "SH-2_04.07.2026",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
