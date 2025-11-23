import { Project } from './types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Basic Dialogue Module',
    description: 'A lightweight and beginner-friendly dialogue module built to offer an intuitive setup, clear structure, and seamless integration into any Roblox project.',
    tags: ['Module Scripts', 'Easy to use Systems'],
    type: 'code',
    codeSnippet: {
      language: 'luau',
      code: `local players = game:GetService("Players")
local proxyPromptService = game:GetService("ProximityPromptService")

local dialogueSystem = {}

--[[ 
!! IT'S EASY TO USE DIALOGUE SYSTEM !!


CONFIG:

npcModel = The NPC model that has the ProximityPrompt
proximityPrompt = The ProximityPrompt inside the NPC model
dialogueBackGround = The Frame that is the dialogue background
dialogueText = The TextLabel inside the dialogue background
nextDialogueButton = The TextButton inside the dialogue background
soundEffect = The Sound that is played every time a letter is typed
dialogueLines = The table that contains the dialogue lines

Made by @FrostSolider25
]]

function dialogueSystem.SetUpDialogue(config)
	local npcModel = config.npcModel
	local proximityPrompt = config.proximityPrompt
	local dialogueBackGround = config.dialogueBackGround
	local dialogueText = config.dialogueText
	local nextDialogueButton = config.nextDialogueButton
	local soundEffect = config.soundEffect
	local dialogueLines = config.dialogueLines
	
	local isDialogueOpen = false
	local isTyping = false
	local currentIndex = 1
	
	local function typeText(line)
		isTyping = true
		
		for i =1, #line do
			
			if not isTyping then
				dialogueText.Text = line
				soundEffect:Stop()
				return
			end
			
			dialogueText.Text = string.sub(line, 1, i)
			soundEffect:Play()
			task.wait(0.05)
		end
		
		isTyping = false
	end
	
	local function openDialogue()
		isDialogueOpen = true
		proximityPrompt.Enabled = false
		dialogueBackGround.Visible = true
		typeText(dialogueLines[currentIndex])
	end
	
	local function closeDialogue()
		isDialogueOpen = false
		proximityPrompt.Enabled = true
		dialogueBackGround.Visible = false
		soundEffect:Stop()
	end
	
	local function nextDialogue()
		if isTyping then isTyping = false return end 
		
		currentIndex += 1
		
		if currentIndex > #dialogueLines then
			closeDialogue()
			currentIndex = 1
			return 
		end
		
		typeText(dialogueLines[currentIndex])
	end
	
	proximityPrompt.Triggered:Connect(function()
		if isDialogueOpen then return end
		openDialogue()
	end)
	
	nextDialogueButton.Activated:Connect(function(input)
		nextDialogue()
	end)
end
return dialogueSystem
`
    }
  },
  {
    id: '2',
    title: 'DataStore Handler',
    description: 'A wrapper for Roblox DataStoreService with session locking and auto-saving features.',
    tags: ['Advanced Systems', 'Luau'],
    type: 'code',
    codeSnippet: {
      language: 'luau',
      code: `local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")

local DataHandler = {}
local sessionData = {}

local playerDataStore = DataStoreService:GetDataStore("PlayerData_V1")

function DataHandler.Load(player)
	local success, data = pcall(function()
		return playerDataStore:GetAsync(player.UserId)
	end)
	
	if success then
		sessionData[player.UserId] = data or {Coins = 0, Level = 1}
		print("Loaded data for " .. player.Name)
	else
		warn("Failed to load data for " .. player.Name)
		player:Kick("Data load failed. Please rejoin.")
	end
end

function DataHandler.Save(player)
	if not sessionData[player.UserId] then return end
	
	local success, err = pcall(function()
		playerDataStore:SetAsync(player.UserId, sessionData[player.UserId])
	end)
	
	if success then
		print("Saved data for " .. player.Name)
	else
		warn("Failed to save data: " .. tostring(err))
	end
	
	sessionData[player.UserId] = nil
end

Players.PlayerAdded:Connect(DataHandler.Load)
Players.PlayerRemoving:Connect(DataHandler.Save)

return DataHandler`
    }
  }
];