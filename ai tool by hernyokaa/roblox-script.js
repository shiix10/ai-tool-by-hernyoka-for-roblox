// DOM Elements
const promptInput = document.getElementById('promptInput');
const generateBtn = document.getElementById('generateBtn');
const outputSection = document.getElementById('outputSection');
const loadingSection = document.getElementById('loadingSection');
const codeOutput = document.getElementById('codeOutput');
const copyBtn = document.getElementById('copyBtn');
const downloadBtn = document.getElementById('downloadBtn');
const newBtn = document.getElementById('newBtn');

// Tab functionality
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
    });
});

// Quick prompts and command items
document.querySelectorAll('.quick-prompt-btn, .command-item').forEach(btn => {
    btn.addEventListener('click', () => {
        promptInput.value = btn.dataset.prompt;
        document.querySelectorAll('.tab-btn')[0].click();
        promptInput.focus();
    });
});

// Particle effect
function createParticles() {
    const particles = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(0, 212, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 5}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        particles.appendChild(particle);
    }
}
createParticles();

// Generate Code
generateBtn.addEventListener('click', async () => {
    const prompt = promptInput.value.trim();
    
    if (!prompt) {
        alert('Please enter what you want to create!');
        return;
    }
    
    generateBtn.disabled = true;
    outputSection.style.display = 'none';
    loadingSection.style.display = 'block';
    
    try {
        const code = await generateCode(prompt);
        displayCode(code);
    } catch (error) {
        alert(`Error: ${error.message}`);
        loadingSection.style.display = 'none';
    } finally {
        generateBtn.disabled = false;
    }
});

async function generateCode(prompt) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return generateSmartCode(prompt);
}

function generateSmartCode(prompt) {
    const lowerPrompt = prompt.toLowerCase();
    
    // Admin Panel
    if (lowerPrompt.includes('admin') && (lowerPrompt.includes('panel') || lowerPrompt.includes('command'))) {
        return generateAdminPanel();
    }
    
    // Pet System
    if (lowerPrompt.includes('pet') && lowerPrompt.includes('system')) {
        return generatePetSystem();
    }
    
    // Shop System
    if (lowerPrompt.includes('shop') && (lowerPrompt.includes('gui') || lowerPrompt.includes('system'))) {
        return generateShopSystem();
    }
    
    // DataStore
    if (lowerPrompt.includes('datastore') || lowerPrompt.includes('data') && lowerPrompt.includes('save')) {
        return generateDataStore();
    }
    
    // Quest System
    if (lowerPrompt.includes('quest')) {
        return generateQuestSystem();
    }
    
    // Inventory System
    if (lowerPrompt.includes('inventory')) {
        return generateInventorySystem();
    }
    
    // Combat System
    if (lowerPrompt.includes('combat') && lowerPrompt.includes('system')) {
        return generateCombatSystem();
    }
    
    // Gun/Weapon
    if (lowerPrompt.includes('gun') || lowerPrompt.includes('shoot')) {
        return generateGun();
    }
    
    // Coin system
    if (lowerPrompt.includes('coin') || lowerPrompt.includes('collect')) {
        return generateCoinSystem();
    }
    
    // Speed pad
    if (lowerPrompt.includes('speed') || lowerPrompt.includes('boost')) {
        return generateSpeedPad();
    }
    
    // Teleporter
    if (lowerPrompt.includes('teleport') || lowerPrompt.includes('portal')) {
        return generateTeleporter();
    }
    
    // Checkpoint
    if (lowerPrompt.includes('checkpoint') || lowerPrompt.includes('obby')) {
        return generateCheckpoint();
    }
    
    // Sword/Tool
    if (lowerPrompt.includes('sword') || lowerPrompt.includes('tool') && lowerPrompt.includes('damage')) {
        return generateSword();
    }
    
    // Door
    if (lowerPrompt.includes('door') || lowerPrompt.includes('open')) {
        return generateDoor();
    }
    
    // GUI/Interface
    if (lowerPrompt.includes('gui') || lowerPrompt.includes('button') || lowerPrompt.includes('menu')) {
        return generateGUI();
    }
    
    // Leaderboard
    if (lowerPrompt.includes('leaderboard') || lowerPrompt.includes('stats') || lowerPrompt.includes('score')) {
        return generateLeaderboard();
    }
    
    // Kill brick
    if (lowerPrompt.includes('kill') || lowerPrompt.includes('lava') || lowerPrompt.includes('damage') || lowerPrompt.includes('hurt')) {
        return generateKillBrick();
    }
    
    // Jump pad
    if (lowerPrompt.includes('jump') || lowerPrompt.includes('bounce') || lowerPrompt.includes('launch')) {
        return generateJumpPad();
    }
    
    // Spinning
    if (lowerPrompt.includes('spin') || lowerPrompt.includes('rotate')) {
        return generateSpinning();
    }
    
    // Tycoon
    if (lowerPrompt.includes('tycoon') || lowerPrompt.includes('purchase') || lowerPrompt.includes('buy')) {
        return generateTycoonButton();
    }
    
    // Gravity
    if (lowerPrompt.includes('gravity')) {
        return generateGravityZone();
    }
    
    // Conveyor
    if (lowerPrompt.includes('conveyor')) {
        return generateConveyor();
    }
    
    // Moving Platform
    if (lowerPrompt.includes('moving') && lowerPrompt.includes('platform')) {
        return generateMovingPlatform();
    }
    
    // Disappearing Platform
    if (lowerPrompt.includes('disappear')) {
        return generateDisappearingPlatform();
    }
    
    // Particles
    if (lowerPrompt.includes('particle') || lowerPrompt.includes('effect')) {
        return generateParticleEffect();
    }
    
    // Rainbow
    if (lowerPrompt.includes('rainbow')) {
        return generateRainbow();
    }
    
    // Day/Night
    if (lowerPrompt.includes('day') && lowerPrompt.includes('night')) {
        return generateDayNight();
    }
    
    // Timer
    if (lowerPrompt.includes('timer')) {
        return generateTimer();
    }
    
    // Round System
    if (lowerPrompt.includes('round')) {
        return generateRoundSystem();
    }
    
    // Team System
    if (lowerPrompt.includes('team')) {
        return generateTeamSystem();
    }
    
    // Notification
    if (lowerPrompt.includes('notification') || lowerPrompt.includes('notify')) {
        return generateNotification();
    }
    
    // Grappling Hook
    if (lowerPrompt.includes('grappl')) {
        return generateGrapplingHook();
    }
    
    // Flashlight
    if (lowerPrompt.includes('flashlight') || lowerPrompt.includes('light')) {
        return generateFlashlight();
    }
    
    // Healing
    if (lowerPrompt.includes('heal')) {
        return generateHealTool();
    }
    
    // Building Tool
    if (lowerPrompt.includes('build')) {
        return generateBuildTool();
    }
    
    // Dropper
    if (lowerPrompt.includes('dropper')) {
        return generateDropper();
    }
    
    // Collector
    if (lowerPrompt.includes('collector')) {
        return generateCollector();
    }
    
    // Upgrader
    if (lowerPrompt.includes('upgrader') || lowerPrompt.includes('upgrade')) {
        return generateUpgrader();
    }
    
    // Rebirth
    if (lowerPrompt.includes('rebirth')) {
        return generateRebirth();
    }
    
    // Trading
    if (lowerPrompt.includes('trad')) {
        return generateTrading();
    }
    
    // Weather
    if (lowerPrompt.includes('weather')) {
        return generateWeather();
    }
    
    // Laser
    if (lowerPrompt.includes('laser')) {
        return generateLaser();
    }
    
    // Wind Zone
    if (lowerPrompt.includes('wind')) {
        return generateWindZone();
    }
    
    // Generic
    return generateGeneric(prompt);
}

// Code generation functions
function generateAdminPanel() {
    return `-- Admin Panel System (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Admin list (add your username here)
local ADMINS = {"YourUsername", "Admin2", "Admin3"}

-- Check if player is admin
local function isAdmin(plr)
    for _, adminName in pairs(ADMINS) do
        if plr.Name == adminName then
            return true
        end
    end
    return false
end

if not isAdmin(player) then
    return -- Exit if not admin
end

-- Create GUI
local screenGui = Instance.new("ScreenGui")
screenGui.Name = "AdminPanel"
screenGui.ResetOnSpawn = false
screenGui.Parent = playerGui

-- Main Frame
local mainFrame = Instance.new("Frame")
mainFrame.Size = UDim2.new(0, 400, 0, 500)
mainFrame.Position = UDim2.new(0.5, -200, 0.5, -250)
mainFrame.BackgroundColor3 = Color3.fromRGB(30, 30, 30)
mainFrame.BorderSizePixel = 0
mainFrame.Parent = screenGui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 12)
corner.Parent = mainFrame

-- Title
local title = Instance.new("TextLabel")
title.Size = UDim2.new(1, 0, 0, 50)
title.BackgroundColor3 = Color3.fromRGB(0, 170, 255)
title.Text = "👑 Admin Panel"
title.TextColor3 = Color3.fromRGB(255, 255, 255)
title.TextScaled = true
title.Font = Enum.Font.GothamBold
title.Parent = mainFrame

local titleCorner = Instance.new("UICorner")
titleCorner.CornerRadius = UDim.new(0, 12)
titleCorner.Parent = title

-- Commands Container
local commandsFrame = Instance.new("ScrollingFrame")
commandsFrame.Size = UDim2.new(1, -20, 1, -70)
commandsFrame.Position = UDim2.new(0, 10, 0, 60)
commandsFrame.BackgroundTransparency = 1
commandsFrame.BorderSizePixel = 0
commandsFrame.ScrollBarThickness = 6
commandsFrame.Parent = mainFrame

local listLayout = Instance.new("UIListLayout")
listLayout.Padding = UDim.new(0, 10)
listLayout.Parent = commandsFrame

-- Command Button Template
local function createCommandButton(text, callback)
    local btn = Instance.new("TextButton")
    btn.Size = UDim2.new(1, -10, 0, 40)
    btn.BackgroundColor3 = Color3.fromRGB(50, 50, 50)
    btn.Text = text
    btn.TextColor3 = Color3.fromRGB(255, 255, 255)
    btn.TextScaled = true
    btn.Font = Enum.Font.Gotham
    btn.Parent = commandsFrame
    
    local btnCorner = Instance.new("UICorner")
    btnCorner.CornerRadius = UDim.new(0, 8)
    btnCorner.Parent = btn
    
    btn.MouseButton1Click:Connect(callback)
    return btn
end

-- Admin Commands
createCommandButton("⚡ Max Speed", function()
    if player.Character and player.Character:FindFirstChild("Humanoid") then
        player.Character.Humanoid.WalkSpeed = 100
    end
end)

createCommandButton("🦘 Max Jump", function()
    if player.Character and player.Character:FindFirstChild("Humanoid") then
        player.Character.Humanoid.JumpPower = 150
    end
end)

createCommandButton("💪 God Mode", function()
    if player.Character and player.Character:FindFirstChild("Humanoid") then
        player.Character.Humanoid.MaxHealth = math.huge
        player.Character.Humanoid.Health = math.huge
    end
end)

createCommandButton("👻 Invisible", function()
    if player.Character then
        for _, part in pairs(player.Character:GetDescendants()) do
            if part:IsA("BasePart") then
                part.Transparency = 1
            end
        end
        player.Character.Head.face.Transparency = 1
    end
end)

createCommandButton("👁️ Visible", function()
    if player.Character then
        for _, part in pairs(player.Character:GetDescendants()) do
            if part:IsA("BasePart") and part.Name ~= "HumanoidRootPart" then
                part.Transparency = 0
            end
        end
        player.Character.Head.face.Transparency = 0
    end
end)

createCommandButton("🔄 Reset Speed", function()
    if player.Character and player.Character:FindFirstChild("Humanoid") then
        player.Character.Humanoid.WalkSpeed = 16
        player.Character.Humanoid.JumpPower = 50
    end
end)

createCommandButton("🏥 Full Health", function()
    if player.Character and player.Character:FindFirstChild("Humanoid") then
        player.Character.Humanoid.Health = player.Character.Humanoid.MaxHealth
    end
end)

createCommandButton("✨ Sparkles", function()
    if player.Character and player.Character:FindFirstChild("HumanoidRootPart") then
        local sparkles = Instance.new("Sparkles")
        sparkles.Parent = player.Character.HumanoidRootPart
    end
end)

-- Draggable
local dragging, dragInput, dragStart, startPos
local function update(input)
    local delta = input.Position - dragStart
    mainFrame.Position = UDim2.new(startPos.X.Scale, startPos.X.Offset + delta.X, startPos.Y.Scale, startPos.Y.Offset + delta.Y)
end

title.InputBegan:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseButton1 then
        dragging = true
        dragStart = input.Position
        startPos = mainFrame.Position
    end
end)

title.InputChanged:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseMovement then
        dragInput = input
    end
end)

title.InputEnded:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseButton1 then
        dragging = false
    end
end)

game:GetService("UserInputService").InputChanged:Connect(function(input)
    if input == dragInput and dragging then
        update(input)
    end
end)

print("Admin panel loaded!")`;
}

function generatePetSystem() {
    return `-- Pet System (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local player = Players.LocalPlayer
local character = player.Character or player.CharacterAdded:Wait()
local humanoidRootPart = character:WaitForChild("HumanoidRootPart")

-- Pet Settings
local PET_OFFSET = Vector3.new(3, 0, 0)
local FOLLOW_SPEED = 0.1

-- Create Pet
local pet = Instance.new("Part")
pet.Name = "Pet"
pet.Size = Vector3.new(2, 2, 2)
pet.BrickColor = BrickColor.new("Bright blue")
pet.Material = Enum.Material.Neon
pet.CanCollide = false
pet.Anchored = false
pet.Parent = workspace

-- Add Sparkles
local sparkles = Instance.new("Sparkles")
sparkles.Parent = pet

-- Make pet float
local bodyPosition = Instance.new("BodyPosition")
bodyPosition.MaxForce = Vector3.new(math.huge, math.huge, math.huge)
bodyPosition.Parent = pet

local bodyGyro = Instance.new("BodyGyro")
bodyGyro.MaxTorque = Vector3.new(math.huge, math.huge, math.huge)
bodyGyro.Parent = pet

-- Follow player
RunService.Heartbeat:Connect(function()
    if character and humanoidRootPart then
        local targetPosition = humanoidRootPart.Position + PET_OFFSET
        bodyPosition.Position = bodyPosition.Position:Lerp(targetPosition, FOLLOW_SPEED)
        bodyGyro.CFrame = CFrame.new(pet.Position, humanoidRootPart.Position)
    end
end)

-- Cleanup on death
character.Humanoid.Died:Connect(function()
    pet:Destroy()
end)

print("Pet spawned!")`;
}

function generateShopSystem() {
    return `-- Shop System (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Create GUI
local screenGui = Instance.new("ScreenGui")
screenGui.Name = "ShopGui"
screenGui.Parent = playerGui

-- Main Frame
local shopFrame = Instance.new("Frame")
shopFrame.Size = UDim2.new(0, 500, 0, 400)
shopFrame.Position = UDim2.new(0.5, -250, 0.5, -200)
shopFrame.BackgroundColor3 = Color3.fromRGB(40, 40, 40)
shopFrame.BorderSizePixel = 0
shopFrame.Visible = false
shopFrame.Parent = screenGui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 15)
corner.Parent = shopFrame

-- Title
local title = Instance.new("TextLabel")
title.Size = UDim2.new(1, 0, 0, 60)
title.BackgroundColor3 = Color3.fromRGB(0, 170, 255)
title.Text = "🛒 Shop"
title.TextColor3 = Color3.fromRGB(255, 255, 255)
title.TextScaled = true
title.Font = Enum.Font.GothamBold
title.Parent = shopFrame

local titleCorner = Instance.new("UICorner")
titleCorner.CornerRadius = UDim.new(0, 15)
titleCorner.Parent = title

-- Items Container
local itemsFrame = Instance.new("ScrollingFrame")
itemsFrame.Size = UDim2.new(1, -20, 1, -80)
itemsFrame.Position = UDim2.new(0, 10, 0, 70)
itemsFrame.BackgroundTransparency = 1
itemsFrame.BorderSizePixel = 0
itemsFrame.ScrollBarThickness = 6
itemsFrame.Parent = shopFrame

local listLayout = Instance.new("UIListLayout")
listLayout.Padding = UDim.new(0, 10)
listLayout.Parent = itemsFrame

-- Shop Items
local items = {
    {name = "Speed Boost", price = 100, effect = function()
        if player.Character and player.Character:FindFirstChild("Humanoid") then
            player.Character.Humanoid.WalkSpeed = 50
        end
    end},
    {name = "Jump Boost", price = 150, effect = function()
        if player.Character and player.Character:FindFirstChild("Humanoid") then
            player.Character.Humanoid.JumpPower = 100
        end
    end},
    {name = "Health Boost", price = 200, effect = function()
        if player.Character and player.Character:FindFirstChild("Humanoid") then
            player.Character.Humanoid.MaxHealth = 200
            player.Character.Humanoid.Health = 200
        end
    end},
}

-- Create Item Button
local function createItemButton(itemData)
    local btn = Instance.new("TextButton")
    btn.Size = UDim2.new(1, -10, 0, 60)
    btn.BackgroundColor3 = Color3.fromRGB(60, 60, 60)
    btn.Text = itemData.name .. " - " .. itemData.price .. " Coins"
    btn.TextColor3 = Color3.fromRGB(255, 255, 255)
    btn.TextScaled = true
    btn.Font = Enum.Font.Gotham
    btn.Parent = itemsFrame
    
    local btnCorner = Instance.new("UICorner")
    btnCorner.CornerRadius = UDim.new(0, 10)
    btnCorner.Parent = btn
    
    btn.MouseButton1Click:Connect(function()
        if player.leaderstats and player.leaderstats:FindFirstChild("Coins") then
            if player.leaderstats.Coins.Value >= itemData.price then
                player.leaderstats.Coins.Value -= itemData.price
                itemData.effect()
                btn.BackgroundColor3 = Color3.fromRGB(0, 255, 0)
                wait(0.3)
                btn.BackgroundColor3 = Color3.fromRGB(60, 60, 60)
            else
                btn.BackgroundColor3 = Color3.fromRGB(255, 0, 0)
                wait(0.3)
                btn.BackgroundColor3 = Color3.fromRGB(60, 60, 60)
            end
        end
    end)
end

for _, item in pairs(items) do
    createItemButton(item)
end

-- Toggle Button
local toggleBtn = Instance.new("TextButton")
toggleBtn.Size = UDim2.new(0, 100, 0, 50)
toggleBtn.Position = UDim2.new(1, -110, 0, 10)
toggleBtn.BackgroundColor3 = Color3.fromRGB(0, 170, 255)
toggleBtn.Text = "🛒 Shop"
toggleBtn.TextColor3 = Color3.fromRGB(255, 255, 255)
toggleBtn.TextScaled = true
toggleBtn.Font = Enum.Font.GothamBold
toggleBtn.Parent = screenGui

local toggleCorner = Instance.new("UICorner")
toggleCorner.CornerRadius = UDim.new(0, 10)
toggleCorner.Parent = toggleBtn

toggleBtn.MouseButton1Click:Connect(function()
    shopFrame.Visible = not shopFrame.Visible
end)

print("Shop system loaded!")`;
}

function generateDataStore() {
    return `-- DataStore System (ServerScriptService)
local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")
local playerDataStore = DataStoreService:GetDataStore("PlayerData")

-- Default data
local function getDefaultData()
    return {
        Coins = 0,
        Level = 1,
        Inventory = {}
    }
end

-- Load player data
local function loadData(player)
    local success, data = pcall(function()
        return playerDataStore:GetAsync(player.UserId)
    end)
    
    if success then
        return data or getDefaultData()
    else
        warn("Failed to load data for " .. player.Name)
        return getDefaultData()
    end
end

-- Save player data
local function saveData(player, data)
    local success = pcall(function()
        playerDataStore:SetAsync(player.UserId, data)
    end)
    
    if success then
        print("Data saved for " .. player.Name)
    else
        warn("Failed to save data for " .. player.Name)
    end
end

-- Player joined
Players.PlayerAdded:Connect(function(player)
    local data = loadData(player)
    
    -- Create leaderstats
    local leaderstats = Instance.new("Folder")
    leaderstats.Name = "leaderstats"
    leaderstats.Parent = player
    
    local coins = Instance.new("IntValue")
    coins.Name = "Coins"
    coins.Value = data.Coins
    coins.Parent = leaderstats
    
    local level = Instance.new("IntValue")
    level.Name = "Level"
    level.Value = data.Level
    level.Parent = leaderstats
    
    -- Store data reference
    player:SetAttribute("DataLoaded", true)
end)

-- Player leaving
Players.PlayerRemoving:Connect(function(player)
    if player:GetAttribute("DataLoaded") then
        local data = {
            Coins = player.leaderstats.Coins.Value,
            Level = player.leaderstats.Level.Value,
            Inventory = {}
        }
        saveData(player, data)
    end
end)

-- Auto-save every 5 minutes
while true do
    wait(300)
    for _, player in pairs(Players:GetPlayers()) do
        if player:GetAttribute("DataLoaded") then
            local data = {
                Coins = player.leaderstats.Coins.Value,
                Level = player.leaderstats.Level.Value,
                Inventory = {}
            }
            saveData(player, data)
        end
    end
end`;
}

function generateQuestSystem() {
    return `-- Quest System (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Quest Data
local quests = {
    {
        name = "Collect 10 Coins",
        description = "Find and collect 10 coins",
        goal = 10,
        progress = 0,
        reward = 100,
        completed = false
    },
    {
        name = "Jump 50 Times",
        description = "Jump 50 times",
        goal = 50,
        progress = 0,
        reward = 50,
        completed = false
    }
}

-- Create GUI
local screenGui = Instance.new("ScreenGui")
screenGui.Name = "QuestGui"
screenGui.Parent = playerGui

local questFrame = Instance.new("Frame")
questFrame.Size = UDim2.new(0, 300, 0, 400)
questFrame.Position = UDim2.new(0, 10, 0.5, -200)
questFrame.BackgroundColor3 = Color3.fromRGB(30, 30, 30)
questFrame.BorderSizePixel = 0
questFrame.Parent = screenGui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 12)
corner.Parent = questFrame

-- Title
local title = Instance.new("TextLabel")
title.Size = UDim2.new(1, 0, 0, 50)
title.BackgroundColor3 = Color3.fromRGB(255, 170, 0)
title.Text = "📜 Quests"
title.TextColor3 = Color3.fromRGB(255, 255, 255)
title.TextScaled = true
title.Font = Enum.Font.GothamBold
title.Parent = questFrame

local titleCorner = Instance.new("UICorner")
titleCorner.CornerRadius = UDim.new(0, 12)
titleCorner.Parent = title

-- Quest List
local questList = Instance.new("ScrollingFrame")
questList.Size = UDim2.new(1, -20, 1, -70)
questList.Position = UDim2.new(0, 10, 0, 60)
questList.BackgroundTransparency = 1
questList.BorderSizePixel = 0
questList.ScrollBarThickness = 6
questList.Parent = questFrame

local listLayout = Instance.new("UIListLayout")
listLayout.Padding = UDim.new(0, 10)
listLayout.Parent = questList

-- Create Quest Card
local function createQuestCard(quest)
    local card = Instance.new("Frame")
    card.Size = UDim2.new(1, -10, 0, 100)
    card.BackgroundColor3 = Color3.fromRGB(50, 50, 50)
    card.BorderSizePixel = 0
    card.Parent = questList
    
    local cardCorner = Instance.new("UICorner")
    cardCorner.CornerRadius = UDim.new(0, 8)
    cardCorner.Parent = card
    
    local questName = Instance.new("TextLabel")
    questName.Size = UDim2.new(1, -10, 0, 25)
    questName.Position = UDim2.new(0, 5, 0, 5)
    questName.BackgroundTransparency = 1
    questName.Text = quest.name
    questName.TextColor3 = Color3.fromRGB(255, 255, 255)
    questName.Font = Enum.Font.GothamBold
    questName.TextScaled = true
    questName.TextXAlignment = Enum.TextXAlignment.Left
    questName.Parent = card
    
    local questDesc = Instance.new("TextLabel")
    questDesc.Size = UDim2.new(1, -10, 0, 20)
    questDesc.Position = UDim2.new(0, 5, 0, 30)
    questDesc.BackgroundTransparency = 1
    questDesc.Text = quest.description
    questDesc.TextColor3 = Color3.fromRGB(200, 200, 200)
    questDesc.Font = Enum.Font.Gotham
    questDesc.TextScaled = true
    questDesc.TextXAlignment = Enum.TextXAlignment.Left
    questDesc.Parent = card
    
    local progressLabel = Instance.new("TextLabel")
    progressLabel.Size = UDim2.new(1, -10, 0, 20)
    progressLabel.Position = UDim2.new(0, 5, 0, 55)
    progressLabel.BackgroundTransparency = 1
    progressLabel.Text = "Progress: " .. quest.progress .. "/" .. quest.goal
    progressLabel.TextColor3 = Color3.fromRGB(0, 255, 0)
    progressLabel.Font = Enum.Font.Gotham
    progressLabel.TextScaled = true
    progressLabel.TextXAlignment = Enum.TextXAlignment.Left
    progressLabel.Parent = card
    
    local rewardLabel = Instance.new("TextLabel")
    rewardLabel.Size = UDim2.new(1, -10, 0, 20)
    rewardLabel.Position = UDim2.new(0, 5, 0, 75)
    rewardLabel.BackgroundTransparency = 1
    rewardLabel.Text = "Reward: " .. quest.reward .. " Coins"
    rewardLabel.TextColor3 = Color3.fromRGB(255, 200, 0)
    rewardLabel.Font = Enum.Font.Gotham
    rewardLabel.TextScaled = true
    rewardLabel.TextXAlignment = Enum.TextXAlignment.Left
    rewardLabel.Parent = card
    
    return card, progressLabel
end

-- Display quests
for _, quest in pairs(quests) do
    createQuestCard(quest)
end

print("Quest system loaded!")`;
}

function generateInventorySystem() {
    return `-- Inventory System (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Inventory Data
local inventory = {}
local maxSlots = 20

-- Create GUI
local screenGui = Instance.new("ScreenGui")
screenGui.Name = "InventoryGui"
screenGui.Parent = playerGui

local invFrame = Instance.new("Frame")
invFrame.Size = UDim2.new(0, 500, 0, 400)
invFrame.Position = UDim2.new(0.5, -250, 0.5, -200)
invFrame.BackgroundColor3 = Color3.fromRGB(30, 30, 30)
invFrame.BorderSizePixel = 0
invFrame.Visible = false
invFrame.Parent = screenGui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 15)
corner.Parent = invFrame

-- Title
local title = Instance.new("TextLabel")
title.Size = UDim2.new(1, 0, 0, 50)
title.BackgroundColor3 = Color3.fromRGB(100, 50, 200)
title.Text = "🎒 Inventory"
title.TextColor3 = Color3.fromRGB(255, 255, 255)
title.TextScaled = true
title.Font = Enum.Font.GothamBold
title.Parent = invFrame

local titleCorner = Instance.new("UICorner")
titleCorner.CornerRadius = UDim.new(0, 15)
titleCorner.Parent = title

-- Grid Container
local gridFrame = Instance.new("Frame")
gridFrame.Size = UDim2.new(1, -20, 1, -70)
gridFrame.Position = UDim2.new(0, 10, 0, 60)
gridFrame.BackgroundTransparency = 1
gridFrame.Parent = invFrame

local gridLayout = Instance.new("UIGridLayout")
gridLayout.CellSize = UDim2.new(0, 90, 0, 90)
gridLayout.CellPadding = UDim2.new(0, 5, 0, 5)
gridLayout.Parent = gridFrame

-- Create Inventory Slots
for i = 1, maxSlots do
    local slot = Instance.new("Frame")
    slot.BackgroundColor3 = Color3.fromRGB(50, 50, 50)
    slot.BorderSizePixel = 0
    slot.Parent = gridFrame
    
    local slotCorner = Instance.new("UICorner")
    slotCorner.CornerRadius = UDim.new(0, 8)
    slotCorner.Parent = slot
    
    local slotLabel = Instance.new("TextLabel")
    slotLabel.Size = UDim2.new(1, 0, 1, 0)
    slotLabel.BackgroundTransparency = 1
    slotLabel.Text = ""
    slotLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
    slotLabel.TextScaled = true
    slotLabel.Font = Enum.Font.Gotham
    slotLabel.Parent = slot
end

-- Toggle Button
local toggleBtn = Instance.new("TextButton")
toggleBtn.Size = UDim2.new(0, 100, 0, 50)
toggleBtn.Position = UDim2.new(1, -110, 0, 70)
toggleBtn.BackgroundColor3 = Color3.fromRGB(100, 50, 200)
toggleBtn.Text = "🎒"
toggleBtn.TextColor3 = Color3.fromRGB(255, 255, 255)
toggleBtn.TextScaled = true
toggleBtn.Font = Enum.Font.GothamBold
toggleBtn.Parent = screenGui

local toggleCorner = Instance.new("UICorner")
toggleCorner.CornerRadius = UDim.new(0, 10)
toggleCorner.Parent = toggleBtn

toggleBtn.MouseButton1Click:Connect(function()
    invFrame.Visible = not invFrame.Visible
end)

print("Inventory system loaded!")`;
}

function generateCombatSystem() {
    return `-- Combat System (Script in ServerScriptService)
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Combat Settings
local PUNCH_DAMAGE = 10
local PUNCH_COOLDOWN = 1
local PUNCH_RANGE = 5

-- Create RemoteEvent
local punchEvent = Instance.new("RemoteEvent")
punchEvent.Name = "PunchEvent"
punchEvent.Parent = ReplicatedStorage

-- Handle punch
punchEvent.OnServerEvent:Connect(function(player)
    local character = player.Character
    if not character then return end
    
    local humanoid = character:FindFirstChild("Humanoid")
    local rootPart = character:FindFirstChild("HumanoidRootPart")
    if not humanoid or not rootPart then return end
    
    -- Check cooldown
    if humanoid:GetAttribute("PunchCooldown") then return end
    humanoid:SetAttribute("PunchCooldown", true)
    
    -- Find targets in range
    for _, otherPlayer in pairs(Players:GetPlayers()) do
        if otherPlayer ~= player and otherPlayer.Character then
            local otherRoot = otherPlayer.Character:FindFirstChild("HumanoidRootPart")
            local otherHumanoid = otherPlayer.Character:FindFirstChild("Humanoid")
            
            if otherRoot and otherHumanoid then
                local distance = (rootPart.Position - otherRoot.Position).Magnitude
                if distance <= PUNCH_RANGE then
                    otherHumanoid:TakeDamage(PUNCH_DAMAGE)
                end
            end
        end
    end
    
    -- Cooldown
    wait(PUNCH_COOLDOWN)
    humanoid:SetAttribute("PunchCooldown", false)
end)

print("Combat system loaded!")

-- CLIENT SCRIPT (LocalScript in StarterPlayer > StarterPlayerScripts)
-- local UserInputService = game:GetService("UserInputService")
-- local ReplicatedStorage = game:GetService("ReplicatedStorage")
-- local punchEvent = ReplicatedStorage:WaitForChild("PunchEvent")
-- 
-- UserInputService.InputBegan:Connect(function(input, gameProcessed)
--     if gameProcessed then return end
--     if input.KeyCode == Enum.KeyCode.F then
--         punchEvent:FireServer()
--     end
-- end)`;
}

function generateGun() {
    return `-- Gun Tool Script (LocalScript in Tool)
local tool = script.Parent
local player = game.Players.LocalPlayer
local mouse = player:GetMouse()
local canShoot = true
local damage = 20
local cooldown = 0.5
local maxAmmo = 30
local currentAmmo = maxAmmo

-- Create GUI for ammo
local playerGui = player:WaitForChild("PlayerGui")
local screenGui = Instance.new("ScreenGui")
screenGui.Parent = playerGui

local ammoLabel = Instance.new("TextLabel")
ammoLabel.Size = UDim2.new(0, 150, 0, 50)
ammoLabel.Position = UDim2.new(1, -160, 1, -60)
ammoLabel.BackgroundColor3 = Color3.fromRGB(0, 0, 0)
ammoLabel.BackgroundTransparency = 0.5
ammoLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
ammoLabel.TextScaled = true
ammoLabel.Text = "Ammo: " .. currentAmmo .. "/" .. maxAmmo
ammoLabel.Font = Enum.Font.GothamBold
ammoLabel.Parent = screenGui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 10)
corner.Parent = ammoLabel

-- Shoot function
tool.Activated:Connect(function()
    if not canShoot or currentAmmo <= 0 then return end
    canShoot = false
    currentAmmo = currentAmmo - 1
    ammoLabel.Text = "Ammo: " .. currentAmmo .. "/" .. maxAmmo
    
    local character = tool.Parent
    local humanoid = character:FindFirstChild("Humanoid")
    if not humanoid then return end
    
    -- Create bullet
    local handle = tool:FindFirstChild("Handle")
    if handle then
        local bullet = Instance.new("Part")
        bullet.Size = Vector3.new(0.2, 0.2, 2)
        bullet.BrickColor = BrickColor.new("Bright yellow")
        bullet.Material = Enum.Material.Neon
        bullet.CanCollide = false
        bullet.CFrame = handle.CFrame
        bullet.Parent = workspace
        
        local bodyVelocity = Instance.new("BodyVelocity")
        bodyVelocity.Velocity = (mouse.Hit.Position - handle.Position).Unit * 200
        bodyVelocity.MaxForce = Vector3.new(math.huge, math.huge, math.huge)
        bodyVelocity.Parent = bullet
        
        -- Damage on touch
        bullet.Touched:Connect(function(hit)
            local targetHumanoid = hit.Parent:FindFirstChild("Humanoid")
            if targetHumanoid and targetHumanoid ~= humanoid then
                targetHumanoid:TakeDamage(damage)
            end
            bullet:Destroy()
        end)
        
        -- Auto destroy after 2 seconds
        game.Debris:AddItem(bullet, 2)
    end
    
    wait(cooldown)
    canShoot = true
end)

-- Reload
local UserInputService = game:GetService("UserInputService")
UserInputService.InputBegan:Connect(function(input, gameProcessed)
    if gameProcessed then return end
    if input.KeyCode == Enum.KeyCode.R then
        currentAmmo = maxAmmo
        ammoLabel.Text = "Ammo: " .. currentAmmo .. "/" .. maxAmmo
    end
end)`;
}

function generateCoinSystem() {
    return `-- Coin Collection System (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Create GUI
local screenGui = Instance.new("ScreenGui")
screenGui.Parent = playerGui

local coinFrame = Instance.new("Frame")
coinFrame.Size = UDim2.new(0, 200, 0, 60)
coinFrame.Position = UDim2.new(0.5, -100, 0, 20)
coinFrame.BackgroundColor3 = Color3.fromRGB(255, 200, 0)
coinFrame.BorderSizePixel = 0
coinFrame.Parent = screenGui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 15)
corner.Parent = coinFrame

local coinLabel = Instance.new("TextLabel")
coinLabel.Size = UDim2.new(1, 0, 1, 0)
coinLabel.BackgroundTransparency = 1
coinLabel.TextScaled = true
coinLabel.Text = "💰 Coins: 0"
coinLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
coinLabel.Font = Enum.Font.GothamBold
coinLabel.Parent = coinFrame

-- Coin counter
local coins = 0

-- Function to collect coin
local function collectCoin(coin)
    coins = coins + 1
    coinLabel.Text = "💰 Coins: " .. coins
    
    -- Play sound
    local sound = Instance.new("Sound")
    sound.SoundId = "rbxassetid://5153734608"
    sound.Volume = 0.5
    sound.Parent = coin
    sound:Play()
    
    -- Visual effect
    coin.Transparency = 1
    coin.CanCollide = false
    
    wait(0.5)
    coin:Destroy()
end

-- Connect to all coins
for _, coin in pairs(workspace:GetDescendants()) do
    if coin.Name == "Coin" and coin:IsA("BasePart") then
        coin.Touched:Connect(function(hit)
            if hit.Parent:FindFirstChild("Humanoid") and hit.Parent.Name == player.Name then
                collectCoin(coin)
            end
        end)
    end
end

-- Connect to new coins
workspace.DescendantAdded:Connect(function(coin)
    if coin.Name == "Coin" and coin:IsA("BasePart") then
        coin.Touched:Connect(function(hit)
            if hit.Parent:FindFirstChild("Humanoid") and hit.Parent.Name == player.Name then
                collectCoin(coin)
            end
        end)
    end
end)`;
}

function generateSpeedPad() {
    return `-- Speed Boost Pad
local speedPad = script.Parent
local BOOST_SPEED = 50
local BOOST_DURATION = 5
local NORMAL_SPEED = 16
local COOLDOWN = 1

local playersOnCooldown = {}

speedPad.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChild("Humanoid")
    if humanoid then
        local player = game.Players:GetPlayerFromCharacter(hit.Parent)
        if player and not playersOnCooldown[player] then
            playersOnCooldown[player] = true
            
            -- Apply speed boost
            humanoid.WalkSpeed = BOOST_SPEED
            
            -- Visual feedback
            speedPad.BrickColor = BrickColor.new("Bright green")
            speedPad.Material = Enum.Material.Neon
            
            -- Particle effect
            local particles = Instance.new("ParticleEmitter")
            particles.Texture = "rbxasset://textures/particles/sparkles_main.dds"
            particles.Rate = 50
            particles.Lifetime = NumberRange.new(1)
            particles.Speed = NumberRange.new(5)
            particles.Parent = hit
            
            -- Reset after duration
            wait(BOOST_DURATION)
            humanoid.WalkSpeed = NORMAL_SPEED
            particles:Destroy()
            
            speedPad.BrickColor = BrickColor.new("Bright blue")
            speedPad.Material = Enum.Material.SmoothPlastic
            
            wait(COOLDOWN)
            playersOnCooldown[player] = nil
        end
    end
end)`;
}

function generateTeleporter() {
    return `-- Teleporter Script
local teleporter = script.Parent
local destination = workspace.TeleportDestination -- Change to your destination part
local cooldown = 2
local playersOnCooldown = {}

teleporter.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChild("Humanoid")
    if humanoid then
        local player = game.Players:GetPlayerFromCharacter(hit.Parent)
        local character = hit.Parent
        local rootPart = character:FindFirstChild("HumanoidRootPart")
        
        if rootPart and player and not playersOnCooldown[player] then
            playersOnCooldown[player] = true
            
            -- Visual effect before teleport
            teleporter.Transparency = 0.5
            local particles = Instance.new("ParticleEmitter")
            particles.Texture = "rbxasset://textures/particles/sparkles_main.dds"
            particles.Rate = 100
            particles.Lifetime = NumberRange.new(0.5)
            particles.Parent = teleporter
            
            wait(0.3)
            
            -- Teleport player
            if destination then
                rootPart.CFrame = destination.CFrame + Vector3.new(0, 3, 0)
            end
            
            -- Reset visual
            particles:Destroy()
            teleporter.Transparency = 0
            
            wait(cooldown)
            playersOnCooldown[player] = nil
        end
    end
end)`;
}

function generateCheckpoint() {
    return `-- Checkpoint System
local checkpoint = script.Parent
local checkpointColor = Color3.fromRGB(0, 255, 0)
local inactiveColor = Color3.fromRGB(100, 100, 100)

checkpoint.BrickColor = BrickColor.new(inactiveColor)
checkpoint.Material = Enum.Material.Neon

local activatedPlayers = {}

checkpoint.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChild("Humanoid")
    if humanoid then
        local player = game.Players:GetPlayerFromCharacter(hit.Parent)
        
        if player and not activatedPlayers[player] then
            activatedPlayers[player] = true
            
            -- Set spawn location
            player.RespawnLocation = checkpoint
            
            -- Visual feedback
            checkpoint.BrickColor = BrickColor.new(checkpointColor)
            
            -- Particle effect
            local particles = Instance.new("ParticleEmitter")
            particles.Texture = "rbxasset://textures/particles/sparkles_main.dds"
            particles.Rate = 50
            particles.Lifetime = NumberRange.new(1)
            particles.Color = ColorSequence.new(checkpointColor)
            particles.Parent = checkpoint
            
            -- Play sound
            local sound = Instance.new("Sound")
            sound.SoundId = "rbxassetid://5153734608"
            sound.Parent = checkpoint
            sound:Play()
            game.Debris:AddItem(sound, 2)
            
            wait(2)
            particles:Destroy()
        end
    end
end)`;
}

function generateSword() {
    return `-- Sword Tool Script (LocalScript in Tool)
local tool = script.Parent
local damage = 25
local cooldown = 1
local canAttack = true

tool.Activated:Connect(function()
    if not canAttack then return end
    canAttack = false
    
    local character = tool.Parent
    local humanoid = character:FindFirstChild("Humanoid")
    
    if humanoid then
        -- Play animation
        local animation = Instance.new("Animation")
        animation.AnimationId = "rbxassetid://522635514"
        local track = humanoid:LoadAnimation(animation)
        track:Play()
        
        -- Swing sound
        local sound = Instance.new("Sound")
        sound.SoundId = "rbxassetid://12222216"
        sound.Parent = tool.Handle
        sound:Play()
        
        -- Damage nearby enemies
        local handle = tool:FindFirstChild("Handle")
        if handle then
            local hitPlayers = {}
            
            for _, part in pairs(workspace:GetPartBoundsInRadius(handle.Position, 7)) do
                local targetHumanoid = part.Parent:FindFirstChild("Humanoid")
                if targetHumanoid and targetHumanoid ~= humanoid then
                    if not hitPlayers[targetHumanoid] then
                        targetHumanoid:TakeDamage(damage)
                        hitPlayers[targetHumanoid] = true
                        
                        -- Hit effect
                        local hitSound = Instance.new("Sound")
                        hitSound.SoundId = "rbxassetid://566593606"
                        hitSound.Parent = part
                        hitSound:Play()
                        game.Debris:AddItem(hitSound, 1)
                    end
                end
            end
        end
    end
    
    wait(cooldown)
    canAttack = true
end)`;
}

function generateDoor() {
    return `-- Auto Door Script
local door = script.Parent
local TweenService = game:GetService("TweenService")
local openPosition = door.Position + Vector3.new(0, 5, 0)
local closedPosition = door.Position
local isOpen = false
local detectionRange = 10

local function openDoor()
    if isOpen then return end
    isOpen = true
    
    local tweenInfo = TweenInfo.new(1, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)
    local tween = TweenService:Create(door, tweenInfo, {Position = openPosition, Transparency = 0.5})
    tween:Play()
    
    -- Sound
    local sound = Instance.new("Sound")
    sound.SoundId = "rbxassetid://1842562975"
    sound.Parent = door
    sound:Play()
    game.Debris:AddItem(sound, 2)
end

local function closeDoor()
    if not isOpen then return end
    isOpen = false
    
    local tweenInfo = TweenInfo.new(1, Enum.EasingStyle.Quad, Enum.EasingDirection.In)
    local tween = TweenService:Create(door, tweenInfo, {Position = closedPosition, Transparency = 0})
    tween:Play()
end

-- Detect players near door
while true do
    wait(0.5)
    local nearbyPlayers = false
    
    for _, player in pairs(game.Players:GetPlayers()) do
        if player.Character then
            local rootPart = player.Character:FindFirstChild("HumanoidRootPart")
            if rootPart and (rootPart.Position - door.Position).Magnitude < detectionRange then
                nearbyPlayers = true
                break
            end
        end
    end
    
    if nearbyPlayers then
        openDoor()
    else
        closeDoor()
    end
end`;
}

function generateGUI() {
    return `-- Custom GUI (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Create ScreenGui
local screenGui = Instance.new("ScreenGui")
screenGui.Name = "CustomGui"
screenGui.Parent = playerGui

-- Create Frame
local frame = Instance.new("Frame")
frame.Size = UDim2.new(0, 350, 0, 250)
frame.Position = UDim2.new(0.5, -175, 0.5, -125)
frame.BackgroundColor3 = Color3.fromRGB(40, 40, 40)
frame.BorderSizePixel = 0
frame.Parent = screenGui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 15)
corner.Parent = frame

-- Title
local title = Instance.new("TextLabel")
title.Size = UDim2.new(1, 0, 0, 60)
title.BackgroundColor3 = Color3.fromRGB(0, 170, 255)
title.Text = "✨ Custom GUI"
title.TextColor3 = Color3.fromRGB(255, 255, 255)
title.TextScaled = true
title.Font = Enum.Font.GothamBold
title.Parent = frame

local titleCorner = Instance.new("UICorner")
titleCorner.CornerRadius = UDim.new(0, 15)
titleCorner.Parent = title

-- Button 1
local button1 = Instance.new("TextButton")
button1.Size = UDim2.new(0, 300, 0, 50)
button1.Position = UDim2.new(0.5, -150, 0, 80)
button1.BackgroundColor3 = Color3.fromRGB(0, 200, 100)
button1.Text = "🚀 Speed Boost"
button1.TextColor3 = Color3.fromRGB(255, 255, 255)
button1.TextScaled = true
button1.Font = Enum.Font.GothamBold
button1.Parent = frame

local btn1Corner = Instance.new("UICorner")
btn1Corner.CornerRadius = UDim.new(0, 10)
btn1Corner.Parent = button1

button1.MouseButton1Click:Connect(function()
    if player.Character and player.Character:FindFirstChild("Humanoid") then
        player.Character.Humanoid.WalkSpeed = 50
        button1.BackgroundColor3 = Color3.fromRGB(0, 255, 0)
        wait(0.2)
        button1.BackgroundColor3 = Color3.fromRGB(0, 200, 100)
    end
end)

-- Button 2
local button2 = Instance.new("TextButton")
button2.Size = UDim2.new(0, 300, 0, 50)
button2.Position = UDim2.new(0.5, -150, 0, 140)
button2.BackgroundColor3 = Color3.fromRGB(255, 100, 100)
button2.Text = "🦘 Jump Boost"
button2.TextColor3 = Color3.fromRGB(255, 255, 255)
button2.TextScaled = true
button2.Font = Enum.Font.GothamBold
button2.Parent = frame

local btn2Corner = Instance.new("UICorner")
btn2Corner.CornerRadius = UDim.new(0, 10)
btn2Corner.Parent = button2

button2.MouseButton1Click:Connect(function()
    if player.Character and player.Character:FindFirstChild("Humanoid") then
        player.Character.Humanoid.JumpPower = 100
        button2.BackgroundColor3 = Color3.fromRGB(255, 0, 0)
        wait(0.2)
        button2.BackgroundColor3 = Color3.fromRGB(255, 100, 100)
    end
end)

-- Close Button
local closeBtn = Instance.new("TextButton")
closeBtn.Size = UDim2.new(0, 40, 0, 40)
closeBtn.Position = UDim2.new(1, -50, 0, 10)
closeBtn.BackgroundColor3 = Color3.fromRGB(255, 50, 50)
closeBtn.Text = "X"
closeBtn.TextColor3 = Color3.fromRGB(255, 255, 255)
closeBtn.TextScaled = true
closeBtn.Font = Enum.Font.GothamBold
closeBtn.Parent = frame

local closeCorner = Instance.new("UICorner")
closeCorner.CornerRadius = UDim.new(0, 10)
closeCorner.Parent = closeBtn

closeBtn.MouseButton1Click:Connect(function()
    frame.Visible = false
end)

-- Make draggable
local dragging, dragInput, dragStart, startPos
local function update(input)
    local delta = input.Position - dragStart
    frame.Position = UDim2.new(startPos.X.Scale, startPos.X.Offset + delta.X, startPos.Y.Scale, startPos.Y.Offset + delta.Y)
end

title.InputBegan:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseButton1 then
        dragging = true
        dragStart = input.Position
        startPos = frame.Position
    end
end)

title.InputChanged:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseMovement then
        dragInput = input
    end
end)

title.InputEnded:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseButton1 then
        dragging = false
    end
end)

game:GetService("UserInputService").InputChanged:Connect(function(input)
    if input == dragInput and dragging then
        update(input)
    end
end)`;
}

function generateLeaderboard() {
    return `-- Leaderboard Script (ServerScriptService)
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
    -- Create leaderstats folder
    local leaderstats = Instance.new("Folder")
    leaderstats.Name = "leaderstats"
    leaderstats.Parent = player
    
    -- Points
    local points = Instance.new("IntValue")
    points.Name = "Points"
    points.Value = 0
    points.Parent = leaderstats
    
    -- Coins
    local coins = Instance.new("IntValue")
    coins.Name = "Coins"
    coins.Value = 0
    coins.Parent = leaderstats
    
    -- Level
    local level = Instance.new("IntValue")
    level.Name = "Level"
    level.Value = 1
    level.Parent = leaderstats
    
    print(player.Name .. " joined with leaderboard!")
end)`;
}

function generateKillBrick() {
    return `-- Kill Brick / Lava Script
local killBrick = script.Parent

killBrick.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChild("Humanoid")
    if humanoid then
        -- Instant kill
        humanoid.Health = 0
        
        -- Visual effect
        killBrick.BrickColor = BrickColor.new("Really red")
        killBrick.Material = Enum.Material.Neon
        
        -- Sound effect
        local sound = Instance.new("Sound")
        sound.SoundId = "rbxassetid://2248511084"
        sound.Parent = killBrick
        sound:Play()
        game.Debris:AddItem(sound, 2)
        
        wait(0.1)
        killBrick.BrickColor = BrickColor.new("Bright red")
    end
end)

-- Make it look like lava
killBrick.Material = Enum.Material.Neon
killBrick.BrickColor = BrickColor.new("Bright red")`;
}

function generateJumpPad() {
    return `-- Jump Pad Script
local jumpPad = script.Parent
local JUMP_POWER = 100
local COOLDOWN = 0.5

local playersOnCooldown = {}

jumpPad.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChild("Humanoid")
    if humanoid then
        local player = game.Players:GetPlayerFromCharacter(hit.Parent)
        local rootPart = hit.Parent:FindFirstChild("HumanoidRootPart")
        
        if rootPart and player and not playersOnCooldown[player] then
            playersOnCooldown[player] = true
            
            -- Launch player upward
            local bodyVelocity = Instance.new("BodyVelocity")
            bodyVelocity.Velocity = Vector3.new(0, JUMP_POWER, 0)
            bodyVelocity.MaxForce = Vector3.new(0, math.huge, 0)
            bodyVelocity.Parent = rootPart
            
            -- Visual feedback
            jumpPad.BrickColor = BrickColor.new("Bright green")
            jumpPad.Material = Enum.Material.Neon
            
            -- Particle effect
            local particles = Instance.new("ParticleEmitter")
            particles.Texture = "rbxasset://textures/particles/sparkles_main.dds"
            particles.Rate = 100
            particles.Lifetime = NumberRange.new(0.5)
            particles.Speed = NumberRange.new(10)
            particles.Parent = jumpPad
            
            -- Sound
            local sound = Instance.new("Sound")
            sound.SoundId = "rbxassetid://158149887"
            sound.Parent = jumpPad
            sound:Play()
            
            -- Remove velocity
            game.Debris:AddItem(bodyVelocity, 0.2)
            
            wait(0.3)
            particles:Destroy()
            jumpPad.BrickColor = BrickColor.new("Bright blue")
            jumpPad.Material = Enum.Material.SmoothPlastic
            
            wait(COOLDOWN)
            playersOnCooldown[player] = nil
        end
    end
end)`;
}

function generateSpinning() {
    return `-- Spinning Object Script
local part = script.Parent
local ROTATION_SPEED = 2

-- Make part spin continuously
game:GetService("RunService").Heartbeat:Connect(function()
    part.CFrame = part.CFrame * CFrame.Angles(0, math.rad(ROTATION_SPEED), 0)
end)

-- Add glow effect
part.Material = Enum.Material.Neon
local pointLight = Instance.new("PointLight")
pointLight.Brightness = 2
pointLight.Range = 10
pointLight.Color = part.Color
pointLight.Parent = part`;
}

function generateTycoonButton() {
    return `-- Tycoon Button Script
local button = script.Parent
local itemToBuy = workspace.ItemToBuy -- Change to your item
local cost = 100
local purchased = false

button.Touched:Connect(function(hit)
    if purchased then return end
    
    local humanoid = hit.Parent:FindFirstChild("Humanoid")
    if humanoid then
        local player = game.Players:GetPlayerFromCharacter(hit.Parent)
        
        if player and player.leaderstats then
            local cash = player.leaderstats:FindFirstChild("Cash") or player.leaderstats:FindFirstChild("Coins")
            
            if cash and cash.Value >= cost then
                purchased = true
                
                -- Deduct cost
                cash.Value = cash.Value - cost
                
                -- Unlock item
                if itemToBuy then
                    itemToBuy.Transparency = 0
                    itemToBuy.CanCollide = true
                end
                
                -- Visual feedback
                button.BrickColor = BrickColor.new("Bright green")
                
                -- Sound
                local sound = Instance.new("Sound")
                sound.SoundId = "rbxassetid://5153734608"
                sound.Parent = button
                sound:Play()
                
                wait(1)
                button:Destroy()
                
                print(player.Name .. " purchased item!")
            else
                -- Not enough money
                button.BrickColor = BrickColor.new("Bright red")
                wait(0.5)
                button.BrickColor = BrickColor.new("Bright blue")
            end
        end
    end
end)`;
}

function generateGravityZone() {
    return `-- Gravity Zone Script
local gravityZone = script.Parent
local GRAVITY_MULTIPLIER = 0.3 -- Lower = less gravity

gravityZone.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChild("Humanoid")
    if humanoid then
        local rootPart = hit.Parent:FindFirstChild("HumanoidRootPart")
        if rootPart then
            -- Create low gravity effect
            local bodyForce = Instance.new("BodyForce")
            bodyForce.Force = Vector3.new(0, rootPart:GetMass() * workspace.Gravity * (1 - GRAVITY_MULTIPLIER), 0)
            bodyForce.Parent = rootPart
            
            -- Visual effect
            gravityZone.Transparency = 0.5
            gravityZone.BrickColor = BrickColor.new("Bright violet")
            
            -- Remove when leaving
            gravityZone.TouchEnded:Connect(function(endHit)
                if endHit == hit then
                    bodyForce:Destroy()
                    gravityZone.Transparency = 0.7
                end
            end)
        end
    end
end)

-- Make zone visible
gravityZone.Transparency = 0.7
gravityZone.CanCollide = false
gravityZone.Material = Enum.Material.ForceField`;
}

function generateConveyor() {
    return `-- Conveyor Belt Script
local conveyor = script.Parent
local SPEED = 20
local DIRECTION = conveyor.CFrame.LookVector

-- Create AssemblyLinearVelocity
local velocity = Instance.new("AssemblyLinearVelocity")
velocity.MaxForce = math.huge
velocity.VelocityConstraintMode = Enum.VelocityConstraintMode.Line
velocity.PrimaryTangentAxis = DIRECTION
velocity.SecondaryTangentAxis = Vector3.new(0, 1, 0)
velocity.Attachment0 = conveyor:FindFirstChildOfClass("Attachment") or Instance.new("Attachment", conveyor)
velocity.Parent = conveyor

-- Move objects on conveyor
conveyor.Touched:Connect(function(hit)
    if hit.Parent:FindFirstChild("Humanoid") or hit:IsA("BasePart") then
        local bodyVelocity = hit:FindFirstChild("ConveyorVelocity")
        if not bodyVelocity then
            bodyVelocity = Instance.new("BodyVelocity")
            bodyVelocity.Name = "ConveyorVelocity"
            bodyVelocity.MaxForce = Vector3.new(math.huge, 0, math.huge)
            bodyVelocity.Velocity = DIRECTION * SPEED
            bodyVelocity.Parent = hit
        end
    end
end)

conveyor.TouchEnded:Connect(function(hit)
    local bodyVelocity = hit:FindFirstChild("ConveyorVelocity")
    if bodyVelocity then
        bodyVelocity:Destroy()
    end
end)

-- Visual
conveyor.Material = Enum.Material.DiamondPlate`;
}

function generateMovingPlatform() {
    return `-- Moving Platform Script
local platform = script.Parent
local TweenService = game:GetService("TweenService")

-- Settings
local MOVE_DISTANCE = 20
local MOVE_TIME = 4
local AXIS = "X" -- X, Y, or Z

-- Calculate positions
local startPos = platform.Position
local endPos = startPos
if AXIS == "X" then
    endPos = startPos + Vector3.new(MOVE_DISTANCE, 0, 0)
elseif AXIS == "Y" then
    endPos = startPos + Vector3.new(0, MOVE_DISTANCE, 0)
else
    endPos = startPos + Vector3.new(0, 0, MOVE_DISTANCE)
end

-- Create tweens
local tweenInfo = TweenInfo.new(MOVE_TIME, Enum.EasingStyle.Linear, Enum.EasingDirection.InOut, -1, true)
local tween = TweenService:Create(platform, tweenInfo, {Position = endPos})

-- Start moving
tween:Play()

-- Make sure platform is anchored
platform.Anchored = true`;
}

function generateDisappearingPlatform() {
    return `-- Disappearing Platform Script
local platform = script.Parent
local VISIBLE_TIME = 3
local INVISIBLE_TIME = 2

-- Function to toggle platform
local function togglePlatform()
    while true do
        -- Visible
        platform.Transparency = 0
        platform.CanCollide = true
        platform.BrickColor = BrickColor.new("Bright blue")
        wait(VISIBLE_TIME)
        
        -- Warning
        for i = 1, 3 do
            platform.Transparency = 0.5
            wait(0.2)
            platform.Transparency = 0
            wait(0.2)
        end
        
        -- Invisible
        platform.Transparency = 1
        platform.CanCollide = false
        wait(INVISIBLE_TIME)
    end
end

-- Start
togglePlatform()`;
}

function generateParticleEffect() {
    return `-- Particle Effect Script
local part = script.Parent

-- Create ParticleEmitter
local particles = Instance.new("ParticleEmitter")
particles.Texture = "rbxasset://textures/particles/sparkles_main.dds"
particles.Rate = 50
particles.Lifetime = NumberRange.new(1, 2)
particles.Speed = NumberRange.new(5, 10)
particles.SpreadAngle = Vector2.new(180, 180)
particles.Color = ColorSequence.new(Color3.fromRGB(0, 170, 255))
particles.Size = NumberSequence.new(0.5)
particles.LightEmission = 1
particles.Parent = part

-- Make part glow
part.Material = Enum.Material.Neon
part.BrickColor = BrickColor.new("Bright blue")`;
}

function generateRainbow() {
    return `-- Rainbow Effect Script
local part = script.Parent
local speed = 0.05

-- Rainbow loop
while true do
    for hue = 0, 1, speed do
        part.Color = Color3.fromHSV(hue, 1, 1)
        wait()
    end
end`;
}

function generateDayNight() {
    return `-- Day/Night Cycle Script (ServerScriptService)
local Lighting = game:GetService("Lighting")

-- Settings
local DAY_LENGTH = 12 * 60 -- 12 minutes in seconds
local NIGHT_LENGTH = 8 * 60 -- 8 minutes in seconds

while true do
    -- Day
    for i = 6, 18, 0.1 do
        Lighting.ClockTime = i
        wait(DAY_LENGTH / 120)
    end
    
    -- Night
    for i = 18, 30, 0.1 do
        Lighting.ClockTime = i
        wait(NIGHT_LENGTH / 120)
    end
    
    -- Reset to morning
    Lighting.ClockTime = 6
end`;
}

function generateTimer() {
    return `-- Timer System (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Create GUI
local screenGui = Instance.new("ScreenGui")
screenGui.Parent = playerGui

local timerLabel = Instance.new("TextLabel")
timerLabel.Size = UDim2.new(0, 200, 0, 60)
timerLabel.Position = UDim2.new(0.5, -100, 0, 100)
timerLabel.BackgroundColor3 = Color3.fromRGB(40, 40, 40)
timerLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
timerLabel.TextScaled = true
timerLabel.Font = Enum.Font.GothamBold
timerLabel.Parent = screenGui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 15)
corner.Parent = timerLabel

-- Timer function
local function formatTime(seconds)
    local minutes = math.floor(seconds / 60)
    local secs = seconds % 60
    return string.format("⏱️ %02d:%02d", minutes, secs)
end

-- Countdown
local timeLeft = 300 -- 5 minutes
while timeLeft > 0 do
    timerLabel.Text = formatTime(timeLeft)
    wait(1)
    timeLeft = timeLeft - 1
end

timerLabel.Text = "⏱️ Time's Up!"
timerLabel.BackgroundColor3 = Color3.fromRGB(255, 0, 0)`;
}

function generateRoundSystem() {
    return `-- Round System (ServerScriptService)
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Settings
local INTERMISSION_TIME = 10
local ROUND_TIME = 120
local MIN_PLAYERS = 2

-- Status
local statusValue = Instance.new("StringValue")
statusValue.Name = "Status"
statusValue.Parent = ReplicatedStorage

-- Round loop
while true do
    -- Wait for players
    repeat
        statusValue.Value = "Waiting for players... (" .. #Players:GetPlayers() .. "/" .. MIN_PLAYERS .. ")"
        wait(1)
    until #Players:GetPlayers() >= MIN_PLAYERS
    
    -- Intermission
    for i = INTERMISSION_TIME, 0, -1 do
        statusValue.Value = "Intermission: " .. i
        wait(1)
    end
    
    -- Round start
    statusValue.Value = "Round started!"
    
    -- Round timer
    for i = ROUND_TIME, 0, -1 do
        statusValue.Value = "Time left: " .. i
        wait(1)
    end
    
    -- Round end
    statusValue.Value = "Round ended!"
    wait(3)
end`;
}

function generateTeamSystem() {
    return `-- Team System (ServerScriptService)
local Players = game:GetService("Players")
local Teams = game:GetService("Teams")

-- Create teams
local redTeam = Instance.new("Team")
redTeam.Name = "Red Team"
redTeam.TeamColor = BrickColor.new("Bright red")
redTeam.AutoAssignable = false
redTeam.Parent = Teams

local blueTeam = Instance.new("Team")
blueTeam.Name = "Blue Team"
blueTeam.TeamColor = BrickColor.new("Bright blue")
blueTeam.AutoAssignable = false
blueTeam.Parent = Teams

-- Auto-assign players
Players.PlayerAdded:Connect(function(player)
    local redCount = #redTeam:GetPlayers()
    local blueCount = #blueTeam:GetPlayers()
    
    if redCount <= blueCount then
        player.Team = redTeam
    else
        player.Team = blueTeam
    end
    
    print(player.Name .. " joined " .. player.Team.Name)
end)`;
}

function generateNotification() {
    return `-- Notification System (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Create GUI
local screenGui = Instance.new("ScreenGui")
screenGui.Name = "NotificationGui"
screenGui.Parent = playerGui

-- Notification function
local function showNotification(message, duration)
    local notif = Instance.new("Frame")
    notif.Size = UDim2.new(0, 300, 0, 60)
    notif.Position = UDim2.new(1, -310, 0, 10)
    notif.BackgroundColor3 = Color3.fromRGB(40, 40, 40)
    notif.BorderSizePixel = 0
    notif.Parent = screenGui
    
    local corner = Instance.new("UICorner")
    corner.CornerRadius = UDim.new(0, 10)
    corner.Parent = notif
    
    local label = Instance.new("TextLabel")
    label.Size = UDim2.new(1, -10, 1, -10)
    label.Position = UDim2.new(0, 5, 0, 5)
    label.BackgroundTransparency = 1
    label.Text = message
    label.TextColor3 = Color3.fromRGB(255, 255, 255)
    label.TextScaled = true
    label.Font = Enum.Font.Gotham
    label.Parent = notif
    
    -- Slide in
    notif:TweenPosition(UDim2.new(1, -310, 0, 10), "Out", "Quad", 0.5, true)
    
    -- Wait and slide out
    wait(duration or 3)
    notif:TweenPosition(UDim2.new(1, 10, 0, 10), "In", "Quad", 0.5, true)
    wait(0.5)
    notif:Destroy()
end

-- Example usage
showNotification("🎉 Welcome to the game!", 3)
wait(4)
showNotification("💰 Collect coins to earn points!", 3)`;
}

function generateGrapplingHook() {
    return `-- Grappling Hook Tool (LocalScript in Tool)
local tool = script.Parent
local player = game.Players.LocalPlayer
local mouse = player:GetMouse()
local character = player.Character or player.CharacterAdded:Wait()
local humanoidRootPart = character:WaitForChild("HumanoidRootPart")

local grappling = false
local maxDistance = 100

tool.Activated:Connect(function()
    if grappling then return end
    
    local target = mouse.Hit.Position
    local distance = (target - humanoidRootPart.Position).Magnitude
    
    if distance <= maxDistance then
        grappling = true
        
        -- Create rope visual
        local rope = Instance.new("Part")
        rope.Size = Vector3.new(0.2, distance, 0.2)
        rope.CFrame = CFrame.new(humanoidRootPart.Position, target) * CFrame.new(0, 0, -distance/2)
        rope.BrickColor = BrickColor.new("Dark stone grey")
        rope.Material = Enum.Material.Neon
        rope.Anchored = true
        rope.CanCollide = false
        rope.Parent = workspace
        
        -- Pull player
        local bodyVelocity = Instance.new("BodyVelocity")
        bodyVelocity.Velocity = (target - humanoidRootPart.Position).Unit * 100
        bodyVelocity.MaxForce = Vector3.new(math.huge, math.huge, math.huge)
        bodyVelocity.Parent = humanoidRootPart
        
        wait(0.5)
        bodyVelocity:Destroy()
        rope:Destroy()
        grappling = false
    end
end)`;
}

function generateFlashlight() {
    return `-- Flashlight Tool (LocalScript in Tool)
local tool = script.Parent
local isOn = false
local light

tool.Activated:Connect(function()
    local character = tool.Parent
    local head = character:FindFirstChild("Head")
    
    if not head then return end
    
    if isOn then
        -- Turn off
        if light then
            light:Destroy()
            light = nil
        end
        isOn = false
    else
        -- Turn on
        light = Instance.new("SpotLight")
        light.Brightness = 5
        light.Range = 60
        light.Angle = 90
        light.Face = Enum.NormalId.Front
        light.Parent = head
        isOn = true
    end
end)

tool.Unequipped:Connect(function()
    if light then
        light:Destroy()
        light = nil
    end
    isOn = false
end)`;
}

function generateHealTool() {
    return `-- Healing Tool (LocalScript in Tool)
local tool = script.Parent
local healAmount = 25
local cooldown = 2
local canHeal = true

tool.Activated:Connect(function()
    if not canHeal then return end
    
    local character = tool.Parent
    local humanoid = character:FindFirstChild("Humanoid")
    
    if humanoid and humanoid.Health < humanoid.MaxHealth then
        canHeal = false
        
        -- Heal
        humanoid.Health = math.min(humanoid.Health + healAmount, humanoid.MaxHealth)
        
        -- Visual effect
        local particles = Instance.new("ParticleEmitter")
        particles.Texture = "rbxasset://textures/particles/sparkles_main.dds"
        particles.Rate = 100
        particles.Lifetime = NumberRange.new(1)
        particles.Color = ColorSequence.new(Color3.fromRGB(0, 255, 0))
        particles.Parent = character:FindFirstChild("HumanoidRootPart")
        
        -- Sound
        local sound = Instance.new("Sound")
        sound.SoundId = "rbxassetid://5153734608"
        sound.Parent = tool.Handle
        sound:Play()
        
        wait(1)
        particles:Destroy()
        
        wait(cooldown - 1)
        canHeal = true
    end
end)`;
}

function generateBuildTool() {
    return `-- Building Tool (LocalScript in Tool)
local tool = script.Parent
local player = game.Players.LocalPlayer
local mouse = player:GetMouse()

local currentPart = nil
local building = false

tool.Equipped:Connect(function()
    -- Create preview part
    currentPart = Instance.new("Part")
    currentPart.Size = Vector3.new(4, 1, 4)
    currentPart.BrickColor = BrickColor.new("Bright blue")
    currentPart.Material = Enum.Material.Neon
    currentPart.Transparency = 0.5
    currentPart.CanCollide = false
    currentPart.Anchored = true
    currentPart.Parent = workspace
    
    -- Follow mouse
    mouse.Move:Connect(function()
        if currentPart then
            currentPart.Position = mouse.Hit.Position
        end
    end)
end)

tool.Activated:Connect(function()
    if currentPart then
        -- Place part
        local newPart = currentPart:Clone()
        newPart.Transparency = 0
        newPart.CanCollide = true
        newPart.Parent = workspace
    end
end)

tool.Unequipped:Connect(function()
    if currentPart then
        currentPart:Destroy()
        currentPart = nil
    end
end)`;
}

function generateDropper() {
    return `-- Dropper System (ServerScriptService)
local dropper = workspace.Dropper -- Change to your dropper location
local dropInterval = 2

while true do
    wait(dropInterval)
    
    -- Create part to drop
    local part = Instance.new("Part")
    part.Size = Vector3.new(2, 2, 2)
    part.BrickColor = BrickColor.new("Bright yellow")
    part.Material = Enum.Material.Neon
    part.Position = dropper.Position
    part.Parent = workspace
    
    -- Add value
    local value = Instance.new("IntValue")
    value.Name = "Worth"
    value.Value = 10
    value.Parent = part
    
    -- Auto-destroy after 30 seconds
    game.Debris:AddItem(part, 30)
end`;
}

function generateCollector() {
    return `-- Collector Script
local collector = script.Parent
local owner = workspace.OwnerValue -- Set this to identify owner

collector.Touched:Connect(function(hit)
    if hit:FindFirstChild("Worth") then
        local worth = hit.Worth.Value
        
        -- Find owner and give money
        local player = game.Players:FindFirstChild(owner.Value)
        if player and player.leaderstats then
            local cash = player.leaderstats:FindFirstChild("Cash") or player.leaderstats:FindFirstChild("Coins")
            if cash then
                cash.Value = cash.Value + worth
            end
        end
        
        -- Visual effect
        collector.BrickColor = BrickColor.new("Bright green")
        
        -- Destroy collected item
        hit:Destroy()
        
        wait(0.1)
        collector.BrickColor = BrickColor.new("Medium stone grey")
    end
end)`;
}

function generateUpgrader() {
    return `-- Upgrader Script
local upgrader = script.Parent
local multiplier = 2

upgrader.Touched:Connect(function(hit)
    if hit:FindFirstChild("Worth") then
        -- Upgrade value
        hit.Worth.Value = hit.Worth.Value * multiplier
        
        -- Visual feedback
        upgrader.BrickColor = BrickColor.new("Bright green")
        hit.BrickColor = BrickColor.new("Bright green")
        
        -- Particles
        local particles = Instance.new("ParticleEmitter")
        particles.Texture = "rbxasset://textures/particles/sparkles_main.dds"
        particles.Rate = 50
        particles.Lifetime = NumberRange.new(0.5)
        particles.Color = ColorSequence.new(Color3.fromRGB(0, 255, 0))
        particles.Parent = hit
        
        wait(0.5)
        particles:Destroy()
        upgrader.BrickColor = BrickColor.new("Bright blue")
    end
end)`;
}

function generateRebirth() {
    return `-- Rebirth System (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Create GUI
local screenGui = Instance.new("ScreenGui")
screenGui.Parent = playerGui

local rebirthBtn = Instance.new("TextButton")
rebirthBtn.Size = UDim2.new(0, 150, 0, 60)
rebirthBtn.Position = UDim2.new(0, 10, 1, -70)
rebirthBtn.BackgroundColor3 = Color3.fromRGB(255, 100, 0)
rebirthBtn.Text = "🔄 Rebirth"
rebirthBtn.TextColor3 = Color3.fromRGB(255, 255, 255)
rebirthBtn.TextScaled = true
rebirthBtn.Font = Enum.Font.GothamBold
rebirthBtn.Parent = screenGui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 10)
corner.Parent = rebirthBtn

-- Rebirth cost
local rebirthCost = 1000

rebirthBtn.MouseButton1Click:Connect(function()
    if player.leaderstats then
        local coins = player.leaderstats:FindFirstChild("Coins")
        local rebirths = player.leaderstats:FindFirstChild("Rebirths")
        
        if not rebirths then
            rebirths = Instance.new("IntValue")
            rebirths.Name = "Rebirths"
            rebirths.Value = 0
            rebirths.Parent = player.leaderstats
        end
        
        if coins and coins.Value >= rebirthCost then
            -- Rebirth
            coins.Value = 0
            rebirths.Value = rebirths.Value + 1
            
            -- Visual feedback
            rebirthBtn.BackgroundColor3 = Color3.fromRGB(0, 255, 0)
            rebirthBtn.Text = "✅ Rebirthed!"
            
            wait(2)
            rebirthBtn.BackgroundColor3 = Color3.fromRGB(255, 100, 0)
            rebirthBtn.Text = "🔄 Rebirth"
        else
            -- Not enough
            rebirthBtn.BackgroundColor3 = Color3.fromRGB(255, 0, 0)
            wait(0.5)
            rebirthBtn.BackgroundColor3 = Color3.fromRGB(255, 100, 0)
        end
    end
end)`;
}

function generateTrading() {
    return `-- Trading System (LocalScript in StarterPlayer > StarterPlayerScripts)
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Create GUI
local screenGui = Instance.new("ScreenGui")
screenGui.Name = "TradingGui"
screenGui.Parent = playerGui

local tradeFrame = Instance.new("Frame")
tradeFrame.Size = UDim2.new(0, 400, 0, 300)
tradeFrame.Position = UDim2.new(0.5, -200, 0.5, -150)
tradeFrame.BackgroundColor3 = Color3.fromRGB(40, 40, 40)
tradeFrame.BorderSizePixel = 0
tradeFrame.Visible = false
tradeFrame.Parent = screenGui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 15)
corner.Parent = tradeFrame

-- Title
local title = Instance.new("TextLabel")
title.Size = UDim2.new(1, 0, 0, 50)
title.BackgroundColor3 = Color3.fromRGB(0, 170, 255)
title.Text = "🤝 Trading"
title.TextColor3 = Color3.fromRGB(255, 255, 255)
title.TextScaled = true
title.Font = Enum.Font.GothamBold
title.Parent = tradeFrame

local titleCorner = Instance.new("UICorner")
titleCorner.CornerRadius = UDim.new(0, 15)
titleCorner.Parent = title

-- Info label
local infoLabel = Instance.new("TextLabel")
infoLabel.Size = UDim2.new(1, -20, 0, 200)
infoLabel.Position = UDim2.new(0, 10, 0, 60)
infoLabel.BackgroundTransparency = 1
infoLabel.Text = "Trading system ready!\\n\\nClick on another player to start a trade."
infoLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
infoLabel.TextScaled = true
infoLabel.Font = Enum.Font.Gotham
infoLabel.Parent = tradeFrame

print("Trading system loaded!")`;
}

function generateWeather() {
    return `-- Weather System (ServerScriptService)
local Lighting = game:GetService("Lighting")

-- Weather types
local weatherTypes = {"Clear", "Rain", "Snow", "Fog"}
local currentWeather = "Clear"

-- Create weather effects
local rain = Instance.new("ParticleEmitter")
rain.Name = "Rain"
rain.Texture = "rbxasset://textures/particles/smoke_main.dds"
rain.Rate = 100
rain.Lifetime = NumberRange.new(2)
rain.Speed = NumberRange.new(50)
rain.Color = ColorSequence.new(Color3.fromRGB(100, 100, 255))
rain.Size = NumberSequence.new(0.1)
rain.Enabled = false

-- Weather loop
while true do
    wait(60) -- Change weather every minute
    
    local newWeather = weatherTypes[math.random(1, #weatherTypes)]
    currentWeather = newWeather
    
    if newWeather == "Clear" then
        Lighting.FogEnd = 100000
        rain.Enabled = false
    elseif newWeather == "Rain" then
        Lighting.FogEnd = 500
        rain.Enabled = true
    elseif newWeather == "Snow" then
        Lighting.FogEnd = 300
        rain.Enabled = true
        rain.Color = ColorSequence.new(Color3.fromRGB(255, 255, 255))
    elseif newWeather == "Fog" then
        Lighting.FogEnd = 100
        rain.Enabled = false
    end
    
    print("Weather changed to: " .. newWeather)
end`;
}

function generateLaser() {
    return `-- Laser Trap Script
local laser = script.Parent
local damage = 10
local damageInterval = 0.5

-- Make laser look dangerous
laser.Material = Enum.Material.Neon
laser.BrickColor = BrickColor.new("Really red")
laser.Transparency = 0.3

-- Damage players
local damagedPlayers = {}

laser.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChild("Humanoid")
    if humanoid then
        local player = game.Players:GetPlayerFromCharacter(hit.Parent)
        if player and not damagedPlayers[player] then
            damagedPlayers[player] = true
            
            -- Damage
            humanoid:TakeDamage(damage)
            
            -- Visual effect
            laser.Transparency = 0
            
            -- Cooldown
            wait(damageInterval)
            laser.Transparency = 0.3
            damagedPlayers[player] = nil
        end
    end
end)`;
}

function generateWindZone() {
    return `-- Wind Zone Script
local windZone = script.Parent
local WIND_FORCE = 50
local WIND_DIRECTION = Vector3.new(1, 0, 0) -- Change direction

windZone.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChild("Humanoid")
    if humanoid then
        local rootPart = hit.Parent:FindFirstChild("HumanoidRootPart")
        if rootPart then
            -- Apply wind force
            local bodyVelocity = rootPart:FindFirstChild("WindForce")
            if not bodyVelocity then
                bodyVelocity = Instance.new("BodyVelocity")
                bodyVelocity.Name = "WindForce"
                bodyVelocity.MaxForce = Vector3.new(math.huge, 0, math.huge)
                bodyVelocity.Velocity = WIND_DIRECTION * WIND_FORCE
                bodyVelocity.Parent = rootPart
            end
        end
    end
end)

windZone.TouchEnded:Connect(function(hit)
    local rootPart = hit.Parent:FindFirstChild("HumanoidRootPart")
    if rootPart then
        local bodyVelocity = rootPart:FindFirstChild("WindForce")
        if bodyVelocity then
            bodyVelocity:Destroy()
        end
    end
end)

-- Make zone visible
windZone.Transparency = 0.7
windZone.CanCollide = false
windZone.BrickColor = BrickColor.new("Cyan")`;
}

function generateGeneric(prompt) {
    return `-- Roblox Lua Script
-- Generated for: ${prompt}

local part = script.Parent

-- Example: Interactive part
part.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChild("Humanoid")
    if humanoid then
        local player = game.Players:GetPlayerFromCharacter(hit.Parent)
        
        if player then
            -- Change color
            part.BrickColor = BrickColor.new("Bright green")
            part.Material = Enum.Material.Neon
            
            print(player.Name .. " touched the part!")
            
            -- Add your custom code here
            -- Examples:
            -- Give points: player.leaderstats.Points.Value += 10
            -- Teleport: hit.Parent.HumanoidRootPart.CFrame = workspace.Destination.CFrame
            -- Play sound: part.Sound:Play()
            -- Apply effect: humanoid.WalkSpeed = 50
            
            wait(1)
            part.BrickColor = BrickColor.new("Medium stone grey")
            part.Material = Enum.Material.SmoothPlastic
        end
    end
end)

-- Tip: Customize this script for your specific needs!
-- Visit create.roblox.com/docs for more examples
-- Be specific in your prompts for better results!`;
}

function displayCode(code) {
    codeOutput.textContent = code;
    loadingSection.style.display = 'none';
    outputSection.style.display = 'block';
    outputSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Copy to clipboard
copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(codeOutput.textContent);
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '✅ Copied!';
        copyBtn.classList.add('copied');
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);
    } catch (error) {
        alert('Failed to copy code. Please select and copy manually.');
    }
});

// Download code
downloadBtn.addEventListener('click', () => {
    const code = codeOutput.textContent;
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roblox-script.lua';
    a.click();
    URL.revokeObjectURL(url);
});

// New generation
newBtn.addEventListener('click', () => {
    outputSection.style.display = 'none';
    promptInput.value = '';
    promptInput.focus();
});
